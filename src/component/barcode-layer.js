/**
 * 条形码积木图层。
 *
 * 继承叠层移动、固定、删除及菜单交互，保存条形码配置并驱动内嵌 JsBarcode 渲染。
 * 绘制导出会重新渲染目标节点后按页面比例绘制，并保留积木层既有的配置与导出接口。
 */
import OverlayLayer from './overlay-layer.js';
import { createElement } from './element.js';
import { barcodeDefaults } from '../core/app-utils.js';
import renderBarcode from '../vendor/echarts-barcode-legacy-api.js';

const barcodeMenuItems = [
  { key: 'del', title: '删除' },
  { key: 'divider' },
  { key: 'fixed', title: '固定' },
];

export default class BarcodeLayer extends OverlayLayer {
  /**
   * 创建条形码积木，保存目标图片节点并在延迟后完成首次渲染。
   * @param {object} options 图层配置。
   * @param {number|string} [options.top=50] 纵坐标，0 保留，其他假值回退为 50。
   * @param {number|string} [options.left=50] 横坐标，0 保留，其他假值回退为 50。
   * @param {number|string} [options.width=300] 宽度，仅 undefined 时使用 300。
   * @param {number|string} [options.height=200] 高度，仅 undefined 时使用 200。
   * @param {string} [options.jsonString] 已序列化的条形码配置。
   * @param {string} [options.id] 外部指定的唯一标识。
   * @returns {void}
   */
  constructor(options) {
    const top = options.top || options.top == 0 ? options.top : 50;
    const left = options.left || options.left == 0 ? options.left : 50;
    const width = options.width === undefined ? 300 : options.width;
    const height = options.height === undefined ? 200 : options.height;
    super({ type: 'barcode', top, left, width, height });
    if (options.id) {
      this.id = options.id;
    }
    const barcodeImage = createElement('img').attr('id', `bar-${this.id}`);
    barcodeImage.on('load', () => {});
    this.barcodeImage = barcodeImage;
    // 内嵌渲染器向图片节点的父容器写入 SVG；包装层铺满积木内容区。
    const imageWrapper = createElement('div')
      .css('position', 'absolute')
      .css('bottom', 0)
      .css('width', '100%')
      .css('height', '100%')
      .child(barcodeImage);
    this.content.child(imageWrapper);
    this.initMenu(barcodeMenuItems);
    this.initBarcodeJson(options.jsonString);
    setTimeout(() => {
      this.initBarcode();
    }, 100);
  }

  /**
   * 返回用于保存到表格数据的条形码图层结构。
   * @returns {object|boolean} 图层存在时为结构对象，否则为 false。
   */
  getJsonData() {
    return this.exist === true && {
      row: this.row,
      col: this.col,
      colspan: this.colspan,
      rowspan: this.rowspan,
      width: this.containerWidth,
      height: this.containerHeight,
      layer_id: this.id,
      offsetX: this.offsetX,
      offsetY: this.offsetY,
      jsonString: this.getBarcodeJsonString(),
    };
  }

  /**
   * 返回积木扩展保存时使用的标识、类型、配置及偏移。
   * @returns {{id: string, type: string, jsonString: string, offset: number[]}} 图层快照。
   */
  getCodeInfo() {
    return {
      id: this.id,
      type: this.type,
      jsonString: this.getBarcodeJsonString(),
      offset: [this.offsetX, this.offsetY],
    };
  }

  /**
   * 更新容器尺寸或条码配置；有 barcodeContent 时立即重新渲染。
   * @param {object} options 新尺寸与条码配置，可含 containerHeight、containerWidth、barcodeContent。
   * @returns {Promise<void>} 更新完成后无值兑现。
   */
  update(options) {
    return new Promise((resolve) => {
      if (options.containerHeight) {
        this.containerHeight = options.containerHeight;
      }
      if (options.containerWidth) {
        this.containerWidth = options.containerWidth;
      }
      if (options.barcodeContent) {
        this.initBarcode(options);
      }
      resolve();
    });
  }

  /**
   * 响应单元格样式尺寸变更，同步位置、宽高并保持原渲染方式。
   * @param {object} position 含位置参数、width 与 height 的样式对象。
   * @returns {void}
   */
  changeCellLayerStyle(position) {
    this.changeLittlePosition(position);
    this.changeCellLayerSize(position.width, position.height);
  }

  /**
   * 仅对真值尺寸同时写容器字段和像素 CSS。
   * @param {number|string} width 新宽度。
   * @param {number|string} height 新高度。
   * @returns {void}
   */
  changeCellLayerSize(width, height) {
    if (width) {
      this.containerWidth = width;
      this.el.css('width', `${width}px`);
    }
    if (height) {
      this.containerHeight = height;
      this.el.css('height', `${height}px`);
    }
  }

  /**
   * 从保存的 JSON 合并默认值恢复条码配置。
   * @param {string} [jsonString] 序列化配置；缺省时与默认配置共享同一对象。
   * @returns {void}
   */
  initBarcodeJson(jsonString) {
    this.barcodeJson = jsonString ? { ...barcodeDefaults, ...JSON.parse(jsonString) } : barcodeDefaults;
  }

  /**
   * 将给定配置与默认值合并并重新渲染当前条码目标。
   * @param {object} [configuration] 新配置；缺省时使用当前 barcodeJson。
   * @returns {void}
   */
  initBarcode(configuration) {
    let activeConfiguration;
    if (configuration) {
      this.barcodeJson = { ...barcodeDefaults, ...configuration };
      activeConfiguration = this.barcodeJson;
    } else {
      activeConfiguration = this.barcodeJson;
    }
    const content = activeConfiguration.barcodeContent;
    if (document.getElementById(`bar-${this.id}`)) {
      renderBarcode(`#bar-${this.id}`, content, activeConfiguration);
      this.initContainerStyle();
    }
  }

  /**
   * 以内容包装节点的实际 CSS 尺寸同步容器宽高。
   * @returns {void}
   */
  initContainerStyle() {
    const contentParent = this.content.el.parentNode;
    this.containerWidth = contentParent.offsetWidth;
    this.containerHeight = contentParent.offsetHeight;
  }

  /**
   * 获取条码配置字符串，并在序列化前补记当前容器的宽高。
   * @returns {string} 当前条码配置的 JSON 字符串。
   */
  getBarcodeJsonString() {
    const configuration = this.barcodeJson;
    if (!configuration.containerWidth && this.containerWidth) {
      configuration.containerWidth = this.containerWidth;
    }
    if (!configuration.containerHeight && this.containerHeight) {
      configuration.containerHeight = this.containerHeight;
    }
    return JSON.stringify(configuration);
  }

  /**
   * 返回图层类型标识。
   * @returns {string} 固定为 barcode。
   */
  getLayerType() {
    return 'barcode';
  }

  /**
   * 刷新条码后按导出倍率绘制到目标画布。
   * @param {CanvasRenderingContext2D} context 导出或打印画布上下文。
   * @param {number} scale 像素倍率。
   * @param {object} [offset] 偏移量，使用 x 和 y。
   * @param {object} [clip] 裁剪边距，使用 l 和 t。
   * @param {*} unusedFetch 未使用的兼容参数。
   * @param {object} [page] 打印分页信息，newTop 和 newLeft 不为 -1 时覆盖容器坐标。
   * @returns {Promise<void>} 绘制尝试结束后无值兑现，目标不存在时仍正常兑现。
   */
  drawImage(context, scale, offset, clip, unusedFetch, page) {
    return new Promise((resolve) => {
      if (this.exist === false) {
        resolve();
      } else {
        let containerLeft = this.containerLeft;
        let containerTop = this.containerTop;
        if (page && page.newTop != -1 && page.newLeft != -1) {
          containerLeft = page.newLeft;
          containerTop = page.newTop;
        }
        const drawLeft = parseInt(containerLeft, 10) + (offset ? offset.x : 0) - (clip ? clip.l : 0);
        let drawTop = parseInt(containerTop, 10) + (offset ? offset.y : 0) - (clip ? clip.t : 0);
        // 固定条码同样为打印表头预留 25 像素。
        if (this.fixed === true) {
          drawTop += 25;
        }
        let width = this.barcodeImage.el.width;
        let height = this.barcodeImage.el.height;
        if (!width) {
          width = this.containerWidth;
        }
        if (!height) {
          height = this.containerHeight;
        }
        const content = this.barcodeJson.barcodeContent;
        const renderTarget = document.getElementById(`bar-${this.id}`);
        if (renderTarget) {
          renderBarcode(`#bar-${this.id}`, content, this.barcodeJson);
          // 原实现使用浅克隆，只复制宿主节点，不复制动态生成的子节点。
          const clonedTarget = renderTarget.cloneNode();
          context.drawImage(clonedTarget, this.npx(drawLeft, scale), this.npx(drawTop, scale), this.npx(width, scale), this.npx(height, scale));
        }
        resolve();
      }
    });
  }

  /**
   * 将条码图片节点按自身尺寸重绘到临时画布并导出。
   * @param {*} unusedPdfSource 兼容调用但未使用的参数。
   * @returns {Promise<{id: string, base64: string}|void>} 图层存在时返回标识与画布数据地址。
   */
  getBase64(unusedPdfSource) {
    return new Promise((resolve) => {
      if (this.exist === false) {
        resolve();
      } else {
        resolve(this.getImageObject(this.barcodeImage.el, this.barcodeImage.el.width, this.barcodeImage.el.height));
      }
    });
  }

  /**
   * 按给定尺寸把图片绘制到临时画布并返回数据地址。
   * @param {CanvasImageSource} image 源图片或画布。
   * @param {number} width 画布宽度。
   * @param {number} height 画布高度。
   * @returns {{id: string, base64: string}} 图层 id 与画布数据地址。
   */
  getImageObject(image, width, height) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    canvas.getContext('2d').drawImage(image, 0, 0, width, height);
    const base64 = canvas.toDataURL();
    return { id: this.id, base64 };
  }

  /**
   * 重绘条码并返回图片节点的浅克隆，供热敏或打印流程同步绘制。
   * @returns {Promise<HTMLImageElement|void>} 克隆节点；节点不存在或图层不存在时无值兑现。
   */
  getPrintImage() {
    return new Promise((resolve) => {
      if (this.exist === false) {
        resolve();
      } else {
        const content = this.barcodeJson.barcodeContent;
        const renderTarget = document.getElementById(`bar-${this.id}`);
        if (renderTarget) {
          renderBarcode(`#bar-${this.id}`, content, this.barcodeJson);
          resolve(renderTarget.cloneNode());
        } else {
          resolve();
        }
      }
    });
  }
}
