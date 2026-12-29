/**
 * 二维码积木图层。
 *
 * 继承叠层拖动、固定与菜单能力，额外保存二维码配置、同步渲染目标节点，
 * 并提供缩放、选区和打印所需的画布数据。保留积木层既有的配置与导出行为。
 */
import OverlayLayer from './overlay-layer.js';
import { createElement } from './element.js';
import { imageDefaults } from '../core/app-utils.js';
import QRCode from '../jmsheet/module-305.js';

const qrCodeMenuItems = [
  { key: 'del', title: '删除' },
  { key: 'divider' },
  { key: 'fixed', title: '固定' },
];

export default class QRCodeLayer extends OverlayLayer {
  /**
   * 创建二维码积木，建立内部渲染容器并在延迟后绘制默认内容。
   * @param {object} options 图层配置。
   * @param {number|string} [options.top=50] 纵坐标，0 保留，其他假值回退为 50。
   * @param {number|string} [options.left=50] 横坐标，0 保留，其他假值回退为 50。
   * @param {number|string} [options.width=128] 宽度，假值时取 imageDefaults.width。
   * @param {number|string} [options.height=128] 高度，假值时取 imageDefaults.height。
   * @param {string} [options.jsonString] 已序列化的二维码配置。
   * @param {string} [options.id] 外部指定的唯一标识。
   * @returns {void}
   */
  constructor(options) {
    const top = options.top || options.top == 0 ? options.top : 50;
    const left = options.left || options.left == 0 ? options.left : 50;
    const width = options.width || imageDefaults.width;
    const height = options.height || imageDefaults.height;
    super({ type: 'qrcode', top, left, width, height });
    // 二维码无需八向缩放柄，尺寸由统一的正方形边长控制。
    this.circles.hide();
    if (options.id) {
      this.id = options.id;
    }
    this.qrCodeId = `qr-${this.id}`;
    const renderTarget = createElement('div').attr('id', this.qrCodeId);
    const contentChild = createElement('div')
      .css('position', 'absolute')
      .css('bottom', 0)
      .child(renderTarget);
    this.contentChild = contentChild;
    this.content.child(contentChild);
    this.initMenu(qrCodeMenuItems);
    this.initCodeJson(options.jsonString);
    // 等待节点挂到文档后再绘制；旧代码固定延迟 100ms，仍由绘制方法复核配置是否变化。
    setTimeout(() => {
      this.initCodeImage();
    }, 100);
  }

  /**
   * 修正内容偏移，将二维码内部包装层的 top 归零。
   * @returns {void}
   */
  changePostionTop() {
    this.contentChild.css('top', 0);
  }

  /**
   * 返回二维码保存到积木数据时使用的标识、类型、配置及偏移。
   * @returns {{id: string, type: string, jsonString: string, offset: number[]}} 图层快照。
   */
  getCodeInfo() {
    return {
      id: this.id,
      type: this.type,
      jsonString: this.getCodeJsonString(),
      offset: [this.offsetX, this.offsetY],
    };
  }

  /**
   * 返回用于表格保存的二维码图层结构。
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
      jsonString: this.getCodeJsonString(),
    };
  }

  /**
   * 更新尺寸或文本配置，并在需要时重新绘制二维码。
   * @param {object} options 更新参数，可含 width、height、text。
   * @returns {Promise<void>} 更新完成后无值兑现。
   */
  update(options) {
    return new Promise((resolve) => {
      if (options.width) {
        this.containerWidth = options.width;
        const widthStyle = `${parseInt(this.containerWidth, 10)}px`;
        this.el.css('width', widthStyle);
        // 旧实现会就地整数化调用方参数，绘制前的配置比较依赖这一行为。
        options.width = parseInt(options.width);
      }
      if (options.height) {
        this.containerHeight = options.height;
        const heightStyle = `${parseInt(this.containerHeight, 10)}px`;
        this.el.css('height', heightStyle);
        options.height = parseInt(options.height);
      }
      if (options.text) {
        this.initCodeImage(options);
      }
      resolve();
    });
  }

  /**
   * 从保存的 JSON 恢复二维码配置；无值时不复制默认对象。
   * @param {string} [jsonString] 序列化配置。
   * @returns {void}
   */
  initCodeJson(jsonString) {
    this.codeJson = jsonString ? { ...imageDefaults, ...JSON.parse(jsonString) } : imageDefaults;
  }

  /**
   * 按配置向目标容器渲染二维码；与当前配置完全相同时跳过 DOM 重绘。
   * @param {object} [configuration] 新的二维码配置；缺省时使用当前已保存配置。
   * @param {*} unusedSecondArgument 兼容旧方法签名的保留参数。
   * @returns {void}
   */
  initCodeImage(configuration, unusedSecondArgument) {
    if (this.compare(configuration) === false) {
      if (configuration) {
        this.codeJson = { ...imageDefaults, ...configuration };
      }
      const renderTarget = document.getElementById(this.qrCodeId);
      if (renderTarget) {
        renderTarget.innerHTML = '';
        const width = this.codeJson.width;
        const height = this.codeJson.height;
        // 内嵌二维码库会在容器内生成可见画布和隐藏图像，边距各留两像素。
        const renderOptions = { ...this.codeJson, width: width - 4, height: height - 4 };
        new QRCode(renderTarget, renderOptions);
      }
    }
  }

  /**
   * 将传入配置与当前配置按默认字段逐一比较。
   * @param {object} configuration 待比较配置。
   * @returns {boolean} 所有默认字段宽松相等时为 true，空配置为 false。
   */
  compare(configuration) {
    let isSame = true;
    if (configuration) {
      for (const key of Object.keys(imageDefaults)) {
        if (this.codeJson[key] != configuration[key]) {
          isSame = false;
        }
      }
    } else {
      isSame = false;
    }
    return isSame;
  }

  /**
   * 序列化当前二维码配置。
   * @returns {string} JSON 字符串。
   */
  getCodeJsonString() {
    return JSON.stringify(this.codeJson);
  }

  /**
   * 返回图层类型标识。
   * @returns {string} 固定为 qrcode。
   */
  getLayerType() {
    return 'qrcode';
  }

  /**
   * 把二维码画布按打印或导出倍率绘制到目标画布。
   * @param {CanvasRenderingContext2D} context 导出或打印画布上下文。
   * @param {number} scale 像素倍率。
   * @param {object} [offset] 偏移量，使用 x 和 y。
   * @param {object} [clip] 裁剪边距，使用 l 和 t。
   * @param {*} unusedFetch 未使用的兼容参数。
   * @param {object} [page] 打印分页信息，newTop 与 newLeft 不为 -1 时覆盖容器坐标。
   * @returns {Promise<void>} 绘制完成后无值兑现；图层不存在时不访问内部节点。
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
        const drawTop = parseInt(containerTop, 10) + (offset ? offset.y : 0) - (clip ? clip.t : 0);
        // 兼容旧二维码库：可见画布是第一个子节点，隐藏的 image 是最后一个子节点。
        const image = document.getElementById(this.qrCodeId).firstChild;
        const width = image.width;
        const height = image.height;
        context.drawImage(image, this.npx(drawLeft, scale), this.npx(drawTop, scale), this.npx(width, scale), this.npx(height, scale));
        resolve();
      }
    });
  }

  /**
   * 导出二维码内部图像节点的数据地址。
   * @param {*} unusedPdfSource 兼容旧调用但未使用的参数。
   * @returns {Promise<{id: string, base64: string}|void>} 图层存在时返回标识与数据地址。
   */
  getBase64(unusedPdfSource) {
    return new Promise((resolve) => {
      if (this.exist === false) {
        resolve();
      } else {
        const image = document.getElementById(this.qrCodeId).lastChild;
        resolve(this.getImageObject(image, image.width, image.height));
      }
    });
  }

  /**
   * 将图片按原尺寸重绘到临时画布并导出。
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
   * 响应单元格样式尺寸变化，先更新偏移与容器尺寸，再按短边重设二维码。
   * @param {object} position 含宽度、高度及位置参数的样式对象。
   * @returns {void}
   */
  changeCellLayerStyle(position) {
    super.changeLittlePosition(position);
    this.changeCellLayerSize(position.width, position.height);
  }

  /**
   * 只有宽高都为真值时才将二维码保持为正方形并重新渲染。
   * @param {number|string} width 目标宽度。
   * @param {number|string} height 目标高度。
   * @returns {void}
   */
  changeCellLayerSize(width, height) {
    if (width && height) {
      const nextConfiguration = JSON.parse(JSON.stringify(this.codeJson));
      const squareSide = width > height ? height : width;
      nextConfiguration.width = squareSide;
      nextConfiguration.height = squareSide;
      this.update(nextConfiguration);
    }
  }

  /**
   * 直接取得二维码隐藏图像节点，供热敏或打印流程同步绘制。
   * @returns {Promise<HTMLImageElement|void>} 内部图像节点；图层不存在时无值兑现。
   */
  getPrintImage() {
    return new Promise((resolve) => {
      if (this.exist === false) {
        resolve();
      } else {
        resolve(document.getElementById(this.qrCodeId).lastChild);
      }
    });
  }
}
