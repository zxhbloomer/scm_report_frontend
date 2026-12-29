/**
 * 单元格图片层：将接口图片资源嵌入单元格区域，并在缩放和打印时保持图片裁剪边界。
 * 继承自通用浮层基类，初始化时仅创建图片节点与裁剪容器；画布导出由
 * `drawImage` 完成，屏幕缩放与高清输出的坐标换算统一走 `npx`。
 */
import { createElement } from './element.js';
import OverlayLayer from './overlay-layer.js';
import { drawImage as drawImageAsset } from '../core/image-draw.js';
import { setImageStyle } from '../core/image-style.js';
import { IMAGE_PATH as imagePath } from '../config/endpoints.js';

export default class CellImageLayer extends OverlayLayer {
  /**
   * 创建单元格图片层：将接口图片资源嵌入单元格区域，并在缩放和打印时保持图片裁剪边界。。
   * @param {object} options 图层宿主传入的配置。
   * @param {string} options.domain 资源服务器源地址。
   * @param {string} options.viewLocalImage 本地图片资源前缀，未提供时使用默认路径。
   * @param {string} options.src 图片地址或相对资源路径。
   * @param {number|string} options.top 容器上边距。
   * @param {number|string} options.left 容器左边距。
   * @param {number|string} options.width 容器宽度。
   * @param {number|string} options.height 容器高度。
   * @param {object} options.cell 所属单元格，包含图片适配模式 imgSize。
   * @returns {void}
   */
  constructor(options) {
    const { domain, viewLocalImage, src, top, left, width, height, cell } = options;
    super({ type: 'img', top, left, width, height });
    this.domain = domain;
    this.viewUrl = viewLocalImage || imagePath;
    this.image = createElement('img').attr('crossOrigin', 'Anonymous');
    this.cell = cell;
    this.containerHeight = height;
    this.containerWidth = width;
    this.setImageSrc(src, width, height);
    // 内层绝对定位容器把图片贴到底部，使图片尺寸由宿主容器统一约束。
    const imageWrapper = createElement('div')
      .css('position', 'absolute')
      .css('bottom', 0)
      .css('width', '100%')
      .css('height', '100%')
      .child(this.image);
    this.content.child(imageWrapper);
  }

  /**
   * 返回保存图层布局和偏移所需的图片选项。
   * @returns {{id: string, offset: Array<number>, type: string}} 图片图层描述。
   */
  getImgOptions() {
    return { id: this.id, offset: [this.offsetX, this.offsetY], type: 'img' };
  }

  /**
   * 返回当前图层类型。
   * @returns {string} 固定为 img。
   */
  getLayerType() { return 'img'; }

  /**
   * 在导出画布上绘制图片外框。
   * @param {CanvasRenderingContext2D} context 目标画布上下文。
   * @param {number} left 图层左侧位置。
   * @param {number} top 图层顶部位置。
   * @param {number} width 图层宽度。
   * @param {number} height 图层高度。
   * @param {number} scale 画布缩放倍率。
   * @returns {void}
   */
  fillImageBorder(context, left, top, width, height, scale) {
    context.save();
    // 极淡的轮廓只用于分页边界标识，不应改变图片本身的颜色。
    context.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    context.rect(this.npx(left, scale), this.npx(top, scale), this.npx(width, scale), this.npx(height, scale));
    context.stroke();
    context.restore();
  }

  /**
   * 随单元格位置变化重新吸附浮层并更新尺寸。
   * @param {object} position 宿主计算出的单元格位置和宽高。
   * @returns {void}
   */
  changeCellLayerStyle(position) {
    this.changeLittlePosition(position);
    this.changeCellLayerSize(position.width, position.height);
  }

  /**
   * 应用非空的新宽高并同步容器 CSS。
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
   * 规范化图片地址，相对资源拼接宿主前缀后写入图片节点。
   * @param {string} src 图片地址或相对路径。
   * @param {number|string} width 预期宽度。
   * @param {number|string} height 预期高度。
   * @returns {void}
   */
  setImageSrc(src, width, height) {
    const normalizedSrc = typeof src === 'string' ? src.trim() : src;
    this.src = normalizedSrc;
    let imageUrl = normalizedSrc || '';
    if (!imageUrl.startsWith('http')) {
      imageUrl = `${this.domain}${this.viewUrl}/${normalizedSrc}`;
    }
    this.image.attr('src', imageUrl);
    setImageStyle(this.image, this.cell.imgSize);
    this.addImageLoadEvent(width, height);
  }
  /**
   * 图片加载完成后记录原始像素尺寸并通知宿主重新计算跨行跨列。
   * @param {number|string} width 预期宽度；保留接口参数以匹配旧调用方。
   * @param {number|string} height 预期高度；保留接口参数以匹配旧调用方。
   * @returns {void}
   */
  addImageLoadEvent(width, height) {
    this.image.on('load', () => {
      this.naturalWidth = `${this.image.el.naturalWidth}px`;
      this.naturalHeight = `${this.image.el.naturalHeight}px`;
      this.resetLayerSize();
    });
  }

  /**
   * 在打印或导出画布上按单元格图片模式绘制当前图层。
   * @param {CanvasRenderingContext2D} context 目标画布上下文。
   * @param {number} scale 画布缩放倍率。
   * @param {object} [offset] 画布坐标偏移。
   * @param {object} [margin] 页边距，t/l 分别代表上/左。
   * @param {Function} fetchImage 图片加载器；本类直接加载图片，保留接口兼容调用位置。
   * @param {object} [override] 指定分页后的左上角 newLeft/newTop。
   * @returns {Promise<void>} 图片绘制或加载失败后的完成信号。
   */
  drawImage(context, scale, offset, margin, fetchImage, override) {
    return new Promise((resolve) => {
      if (this.exist === false) {
        resolve();
        return;
      }
      const image = new Image();
      image.crossOrigin = 'Anonymous';
      let imageUrl = this.src || '';
      if (imageUrl.startsWith('http')) {
        // 追加时间戳避免浏览器缓存旧图片；本地适配器接收远端图片时走原始图片。
        imageUrl = `${imageUrl}?time=${new Date().getTime()}`;
      } else {
        imageUrl = `${this.domain}${this.viewUrl}/${this.src}`;
      }
      image.src = imageUrl;
      const width = parseInt(this.containerWidth, 10);
      const height = parseInt(this.containerHeight, 10);
      let left = this.containerLeft;
      let top = this.containerTop;
      if (override && override.newTop != -1 && override.newLeft != -1) {
        left = override.newLeft;
        top = override.newTop;
      }
      // 分页偏移减去页边距，再叠加图层自己的虚拟滚动偏移与宿主指定坐标。
      let drawLeft = parseInt(left) + (offset ? offset.x : 0) - (margin ? margin.l : 0);
      let drawTop = parseInt(top) + (offset ? offset.y : 0) - (margin ? margin.t : 0);
      if (this.offsetX) drawLeft += Number(this.offsetX);
      if (this.offsetY) drawTop += Number(this.offsetY);
      image.addEventListener('load', () => {
        drawImageAsset({
          ctx: context,
          boxH: height - 1,
          boxW: width - 1,
          imgHeight: image.height,
          imgWidth: image.width,
          imgSize: +this.cell.imgSize,
          img: image,
          targetLeft: this.npx(drawLeft, scale),
          targetTop: this.npx(drawTop, scale),
        });
        resolve();
      });
      image.addEventListener('error', () => {
        // 单张图片缺失不阻断整页导出，仅记录原始 URL 后继续。
        console.log('未找到图', imageUrl);
        resolve();
      });
    });
  }
}
