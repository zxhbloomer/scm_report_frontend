/**
 * 图表积木图层。
 *
 * 继承通用叠层交互，管理配置弹窗、远程图表数据、背景图、点击选中的数据透传，
 * 以及导出图片和打印时的图表截图。保留积木层既有的位置、配置与导出行为。
 */
import OverlayLayer from './overlay-layer.js';
import ChartConfigDialog from './chart-config-dialog.js';
import PieChartLayer from './pie-chart-layer.js';
import { fetchJson } from '../core/app-utils.js';

const chartLayerMenuItems = [
  { key: 'del', title: '删除' },
  { key: 'divider' },
  { key: 'fixed', title: '固定' },
];

export default class ChartLayer extends OverlayLayer {
  /**
   * 创建图表积木，绑定拖动、配置确认和右键菜单。
   * @param {object} options 图层配置。
   * @param {number|string} [options.top=50] 纵坐标，只有未提供时才使用 50。
   * @param {number|string} [options.left=50] 横坐标，只有未提供时才使用 50。
   * @param {number|string} [options.width] 宽度，缺省或假值时取 650。
   * @param {number|string} [options.height] 高度，缺省或假值时取 350。
   * @param {boolean} [options.readOnly] 是否只读，原样保存在实例上。
   * @returns {void}
   */
  constructor(options) {
    const { top = 50, left = 50, readOnly } = options;
    const width = options.width || 650;
    const height = options.height || 350;
    super({ type: 'chart', top, left, width, height });
    this.readOnly = readOnly;
    // 图表内容自行处理拖动，隐藏基类通用移动手柄并改走方向 10 的拖动流程。
    this.mover.hide();
    this.content.on('mousedown', (event) => {
      this.mousedown(event, 10);
    });
    this.config = new ChartConfigDialog();
    this.config.ok = () => {
      this.configCallback();
    };
    this.initMenu(chartLayerMenuItems);
    this.extData = '';
    this.chartType = '';
    this.backgroudImage = '';
    this.domain = '';
    this.backgroud = { enabled: false, color: '#fff', image: '' };
  }

  /**
   * 替换图层背景配置对象。
   * @param {object} background 背景配置；假值时不覆盖当前配置。
   * @returns {ChartLayer} 当前图层，便于链式调用。
   */
  setBackgroud(background) {
    if (background) {
      this.backgroud = background;
    }
    return this;
  }

  /**
   * 保存资源域名，供相对路径背景图拼接访问前缀。
   * @param {string} domain 资源域名。
   * @returns {ChartLayer} 当前图层。
   */
  setDomain(domain) {
    this.domain = domain;
    return this;
  }

  /**
   * 初始化图表实例，挂载配置弹窗和内容节点。
   * @param {object} chartOption 图表配置，可能含 self_chart_type 类型标记。
   * @param {string} [configUrl] 数据请求地址。
   * @returns {ChartLayer} 当前图层。
   */
  initChart(chartOption, configUrl) {
    if (chartOption.self_chart_type) {
      this.chartType = chartOption.self_chart_type;
      // 类型只作为图层元数据保存，原实现会从传给绘图库的配置中移除。
      delete chartOption.self_chart_type;
    }
    const chart = new PieChartLayer(this.containerWidth, this.containerHeight).init(chartOption);
    this.chart = chart;
    this.handleBackground(chartOption);
    this.content.child(chart.el);
    this.configChart = () => {
      this.config.openModal(this.chart.getOption());
    };
    this.configUrl = configUrl || '';
    this.config.setConfigUrl(this.configUrl);
    return this;
  }

  /**
   * 为图表事件注册点击回调，并附带注册当时的 extData。
   * @param {Function} listener 接收合并后事件对象与 extData 的回调。
   * @returns {void}
   */
  addClickEvent(listener) {
    const extData = this.extData;
    this.chart.chartInstance.on('click', (event) => {
      listener({ ...event, extData });
    });
  }

  /**
   * 将背景设置应用到图表配置，必要时下载图片并等待重绘。
   * @param {object} chartOption 即将传给图表实例的配置对象。
   * @returns {void}
   */
  handleBackground(chartOption) {
    if (!chartOption) {
      return;
    }
    const background = this.backgroud;
    if (background) {
      if (this.isObject(background) && background.enabled == 1) {
        if (background.image) {
          if (!this.backgroudImage || this.backgroudImage.src != background.image) {
            const image = document.createElement('img');
            if (background.image.includes('http')) {
              image.crossOrigin = 'Anonymous';
              image.src = background.image;
            } else {
              const localImageRoot = window.xs.data.settings.viewLocalImage;
              const separator = background.image.startsWith('/') ? localImageRoot : `${localImageRoot}/`;
              image.src = `${this.domain}${separator}${background.image}`;
            }
            this.backgroudImage = image;
            this.refreshBackgroundImage(image);
          }
          chartOption.backgroundColor = { repeat: 'repeat', image: this.backgroudImage };
        } else {
          chartOption.backgroundColor = background.color || '#fff';
        }
      } else {
        delete chartOption.backgroundColor;
      }
    }
  }

  /**
   * 背景图片加载完成后写回图表背景。
   * @param {HTMLImageElement} image 已开始加载的图片节点。
   * @returns {void}
   */
  refreshBackgroundImage(image) {
    image.onload = () => {
      this.chart.chartInstance.setOption({
        backgroundColor: { image, repeat: 'repeat' },
      });
    };
  }

  /**
   * 判断值是否为普通对象。
   * @param {*} value 待判断值。
   * @returns {boolean} 对象字符串标签为 [object Object] 时返回 true。
   */
  isObject(value) {
    return Object.prototype.toString.call(value) === '[object Object]';
  }

  /**
   * 异步取得初始数据并创建图表。
   * @param {object} chartOption 图表配置。
   * @param {string} [configUrl] 数据地址；未提供时按本地配置直接创建。
   * @returns {Promise<void>} 无数据或请求业务失败时以业务消息拒绝。
   */
  initOption(chartOption, configUrl) {
    return new Promise((resolve, reject) => {
      if (configUrl) {
        fetchJson(configUrl).then((response) => {
          if (response.success) {
            console.log('res.result', response.result);
            if (this.getLastOption(chartOption, response.result) === true) {
              this.initChart(chartOption, configUrl);
              resolve();
            } else {
              reject('请求无数据');
            }
          } else {
            reject(response.message);
          }
        });
      } else {
        this.handleBackground(chartOption);
        this.initChart(chartOption, configUrl);
        resolve();
      }
    });
  }

  /**
   * 异步刷新已有图表配置与数据。
   * @param {object} chartOption 图表配置。
   * @param {string} [configUrl] 新的数据请求地址。
   * @returns {Promise<void>} 无数据或业务失败时拒绝。
   */
  update(chartOption, configUrl) {
    this.configUrl = configUrl || '';
    this.config.setConfigUrl(this.configUrl);
    return new Promise((resolve, reject) => {
      if (configUrl) {
        fetchJson(configUrl).then((response) => {
          if (response.success) {
            console.log('res.result', response.result);
            if (this.getLastOption(chartOption, response.result) === true) {
              this.handleBackground(chartOption);
              this.chart.init(chartOption);
              resolve();
            } else {
              reject('请求无数据');
            }
          } else {
            reject(response.message);
          }
        });
      } else {
        this.handleBackground(chartOption);
        this.chart.init(chartOption);
        resolve();
      }
    });
  }

  /**
   * 合并背景字段后立即按当前图表选项重绘。
   * @param {object} backgroundPatch 背景补丁，假值字段写为空字符串。
   * @returns {void}
   */
  updateBackground(backgroundPatch) {
    for (const key of Object.keys(backgroundPatch)) {
      this.backgroud[key] = backgroundPatch[key] || '';
    }
    this.update(this.chart.getOption());
  }

  /**
   * 以浅合并方式追加图表扩展数据，并同步其中的图表类型。
   * @param {object} extData 新的扩展数据。
   * @returns {ChartLayer} 当前图层。
   */
  setChartExtData(extData) {
    this.extData = { ...extData };
    if (extData && extData.chartType) {
      this.chartType = extData.chartType;
    }
    return this;
  }

  /**
   * 从数据地址刷新现有图表，仅更新图表选项中的系列数据。
   * @param {string} configUrl 数据请求地址。
   * @returns {Promise<void>} 无数据、无地址或业务失败时拒绝。
   */
  refresh(configUrl) {
    return new Promise((resolve, reject) => {
      if (!configUrl) {
        reject('请求地址不存在!');
      }
      this.configUrl = configUrl;
      this.config.setConfigUrl(configUrl);
      fetchJson(configUrl).then((response) => {
        if (response.success) {
          console.log('res.result', response.result);
          const option = this.chart.getOption();
          if (this.getLastOption(option, response.result) === true) {
            this.chart.draw(option);
          } else {
            reject('请求无数据');
          }
        } else {
          reject(response.message);
        }
      });
    });
  }

  /**
   * 将服务端返回结果按系列名称写进图表选项。
   * @param {object} option 现有图表选项，会被原地修改。
   * @param {Array} remoteResult 服务端返回的数据数组。
   * @returns {boolean} 有数据时返回 true；空结果返回 false。
   */
  getLastOption(option, remoteResult) {
    if (!remoteResult || remoteResult.length == 0) {
      return false;
    }
    if (remoteResult.length == 1) {
      option.series[0].data = remoteResult[0].data;
    } else {
      for (const currentSeries of option.series) {
        // 旧实现通过 filter 的比较回调顺带把返回项名称改成当前系列名。
        const matched = remoteResult.filter((remoteSeries) => {
          return (remoteSeries.name = currentSeries.name);
        });
        if (matched && matched.length > 0) {
          currentSeries.data = matched[0].data;
        }
      }
    }
    return true;
  }

  /**
   * 按当前尺寸重新布局图表。
   * @returns {void}
   */
  resize() {
    this.chart.resize();
  }

  /**
   * 响应配置弹窗确认：清空后按配置重新请求或设置本地图表数据。
   * @returns {void}
   */
  configCallback() {
    this.chart.chartInstance.clear();
    const configInfo = this.config.getConfigInfo();
    if (configInfo.url) {
      this.configUrl = configInfo.url;
      fetchJson(configInfo.url).then((response) => {
        if (response.success) {
          console.log('res.result', response.result);
          this.chart.setData(configInfo.json, response.result);
          this.config.close();
        } else {
          window.alert(response.message);
        }
      });
    } else {
      this.configUrl = '';
      this.chart.setData(configInfo.json, false);
      this.config.close();
    }
  }

  /**
   * 在图层缩放或移动后同步图表尺寸。
   * @param {number} direction 发生结束的方向索引。
   * @returns {void}
   */
  moveCallback(direction) {
    if ([0, 1, 2, 3, 4, 5, 5, 6, 7].indexOf(direction) >= 0) {
      this.resize();
    }
  }

  /**
   * 返回已固定且存在的图表绘制位置。
   * @returns {object|boolean} 位置对象；不满足条件时为 false。
   */
  getDrawObject() {
    if (this.exist === true && this.fixed === true) {
      return {
        width: this.containerWidth,
        height: this.containerHeight,
        top: parseInt(this.containerTop, 10) + 2,
        left: parseInt(this.containerLeft, 10) + 2,
      };
    }
    return false;
  }

  /**
   * 返回图层类型标识。
   * @returns {string} 固定为 chart。
   */
  getLayerType() {
    return 'chart';
  }

  /**
   * 返回配置弹窗可读取的地址和图表选项。
   * @returns {{url: string, option: object}} 当前图表配置。
   */
  getChartConfig() {
    return { url: this.configUrl, option: this.chart.getOption() };
  }

  /**
   * 返回双击或配置事件使用的图表数据。
   * @returns {object} 图层 id、类型、选项、扩展数据、偏移与背景。
   */
  getChartOptions() {
    return {
      id: this.id,
      chartType: this.chartType,
      options: this.chart.getOption(),
      extData: this.extData,
      offset: [this.offsetX, this.offsetY],
      backgroud: this.backgroud,
    };
  }

  /**
   * 导出用于保存到积木 JSON 的图层结构与图表选项。
   * @returns {object|boolean} 存在时返回序列化数据，否则为 false。
   */
  getJsonData() {
    if (this.exist === true) {
      const chartType = this.chartType;
      // 扩展数据在原实现中会持续复用，因此类型字段会回写到同一个对象或字符串。
      if (this.extData) {
        this.extData.chartType = chartType;
      } else {
        this.extData = { chartType };
      }
      return {
        row: this.row,
        col: this.col,
        colspan: this.colspan,
        rowspan: this.rowspan,
        width: this.containerWidth,
        height: this.containerHeight,
        config: JSON.stringify(this.chart.getOption()),
        url: this.configUrl,
        extData: this.extData,
        layer_id: this.id,
        offsetX: this.offsetX,
        offsetY: this.offsetY,
        backgroud: this.backgroud,
      };
    }
    return false;
  }

  /**
   * 请求图表图片地址，当前参数仅为兼容旧调用保留。
   * @param {*} unusedScale 未使用的旧调用参数。
   * @returns {string} 由图表对象导出的白底图片数据。
   */
  getChartImgUrl(unusedScale) {
    return this.chart.getDataURL({ backgroundColor: '#fff' });
  }

  /**
   * 将图表截图按打印比例绘制到目标画布，并等待图片加载完成。
   * @param {CanvasRenderingContext2D} context 导出或打印画布上下文。
   * @param {number} scale 像素倍率。
   * @param {object} [offset] 导出偏移，使用 x 和 y。
   * @param {object} [clip] 裁剪边距，使用 l 和 t。
   * @param {*} unusedFetch 兼容基类签名但未使用的参数。
   * @param {object} [page] 打印分页信息，newTop 和 newLeft 为 -1 表示不覆盖。
   * @returns {Promise<HTMLImageElement|void>} 图片绘制完成后以图片节点兑现；图层不存在时无值兑现。
   */
  drawImage(context, scale, offset, clip, unusedFetch, page) {
    return new Promise((resolve) => {
      if (this.exist === false) {
        resolve();
      } else {
        const image = new Image();
        this.chart.getChartImageForCanvas().then((imageData) => {
          image.src = imageData;
          const width = parseInt(this.containerWidth, 10) - 4;
          const height = parseInt(this.containerHeight, 10) - 4;
          image.style.width = `${width}px`;
          image.style.height = `${height}px`;
          let containerLeft = this.containerLeft;
          let containerTop = this.containerTop;
          if (page && page.newTop != -1 && page.newLeft != -1) {
            containerLeft = page.newLeft;
            containerTop = page.newTop;
          }
          const drawLeft = parseInt(containerLeft, 10) + (offset ? offset.x : 0) - (clip ? clip.l : 0);
          let drawTop = parseInt(containerTop, 10) + (offset ? offset.y : 0) - (clip ? clip.t : 0);
          // 固定图表在打印绘制时预留 25 像素的表头高度。
          if (this.fixed === true) {
            drawTop += 25;
          }
          image.addEventListener('load', () => {
            context.drawImage(image, this.npx(drawLeft, scale), this.npx(drawTop, scale), this.npx(width, scale), this.npx(height, scale));
            resolve(image);
          });
        });
      }
    });
  }

  /**
   * 导出图表图片；结果中的 base64 实为图片 data URL。
   * @param {*} unusedPdfSource 兼容旧调用的未使用参数。
   * @returns {Promise<{id: string, base64: string}|void>} 图片加载后返回标识与数据地址。
   */
  getBase64(unusedPdfSource) {
    return new Promise((resolve) => {
      if (this.exist === false) {
        resolve();
      } else {
        const image = new Image();
        image.src = this.chart.getImageSrc();
        const width = parseInt(this.containerWidth, 10) - 4;
        const height = parseInt(this.containerHeight, 10) - 4;
        image.width = width;
        image.height = height;
        image.addEventListener('load', () => {
          resolve({ id: this.id, base64: image.src });
        });
      }
    });
  }

  /**
   * 将指定图片按目标尺寸绘制到临时画布并导出。
   * @param {CanvasImageSource} image 源图片或画布。
   * @param {number} width 画布宽度。
   * @param {number} height 画布高度。
   * @returns {{id: string, base64: string}} 图层 id 与画布数据地址。
   */
  getImageObject(image, width, height) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    canvas.getContext('2d').drawImage(image, 0, 0, width, height);
    const base64 = canvas.toDataURL();
    return { id: this.id, base64 };
  }

  /**
   * 在新窗口以 iframe 预览图表地址。
   * @param {string} imageUrl 要预览的地址。
   * @returns {void}
   */
  testViewImage(imageUrl) {
    const previewMarkup = `<iframe width='900px' height='500px' src='${imageUrl}'></iframe>`;
    const previewWindow = window.open();
    previewWindow.document.open();
    previewWindow.document.write(previewMarkup);
    previewWindow.document.close();
  }

  /**
   * 向当前图表实例推送新的系列数据。
   * @param {Array} series 新的系列数组。
   * @returns {void}
   */
  reloadData(series) {
    this.chart.reloadData(series);
  }

  /**
   * 取得打印所需的图表图片，按容器宽高减四像素生成已加载的图片节点。
   * @returns {Promise<HTMLImageElement|void>} 图片 load 后返回图片；图层不存在时无值兑现。
   */
  getPrintImage() {
    return new Promise((resolve) => {
      if (this.exist === false) {
        resolve();
      } else {
        this.chart.getChartImage(this.extraFlag).then((imageData) => {
          const image = new Image();
          image.src = imageData;
          const width = parseInt(this.containerWidth, 10) - 4;
          const height = parseInt(this.containerHeight, 10) - 4;
          image.style.width = `${width}px`;
          image.style.height = `${height}px`;
          image.addEventListener('load', () => {
            resolve(image);
          });
        });
      }
    });
  }
}
