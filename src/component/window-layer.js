/**
 * 富文本/网页窗口浮层：在临时 iframe 中渲染一段 HTML，再用 html2canvas 生成
 * 快照图供画布打印；继承 OverlayLayer 的拖动、缩放、分页和选中行为。
 */
import { createElement } from './element.js';
import html2canvas from 'html2canvas';
import OverlayLayer from './overlay-layer.js';

/**
 * 当前富文本层所依赖的工作表宿主；首次构造时由 windowLayer 写入，后续截图沿用。
 * 该模块级引用沿用旧实现只保留最近一个宿主的行为。
 */
let pendingSheet = null;

/**
 * 尝试把 URI 编码的网页内容恢复成明文，普通 HTML 保持原样。
 * @param {string} source 待处理的 HTML 字符串。
 * @returns {string} 解码成功后的文本或原始文本。
 */
function decodeHtmlSource(source) {
  try {
    return decodeURIComponent(source);
  } catch (error) {
    return source;
  }
}

export default class WindowLayer extends OverlayLayer {
  /**
   * 创建富文本浮层的临时页面容器并生成首帧快照。
   * @param {object} options 富文本图层配置。
   * @param {string} options.src HTML 文本或经过 URI 编码的 HTML 文本。
   * @param {number|string} options.top 容器上边距。
   * @param {number|string} options.left 容器左边距。
   * @param {number|string} options.width 容器宽度。
   * @param {number|string} options.height 容器高度。
   * @param {object} options.cell 所属单元格。
   * @param {number} options.ri 所属行索引。
   * @param {number} options.ci 所属列索引。
   * @param {object} options.sheet 工作表宿主，用于自动行高与图片导出。
   * @returns {void}
   */
  constructor(options) {
    const { src, top, left, width, height, cell, ri, ci, sheet } = options;
    pendingSheet = sheet;
    super({ type: 'richText', top, left, width, height });
    this.image = createElement('img').attr('crossOrigin', 'Anonymous');
    this.cell = cell;
    this.iframeId = `iframe_${this.id}`;
    this.ri = ri;
    this.ci = ci;
    this.setImageSrc(src, width, height);
    // 内层容器把快照图贴齐内容区底部，尺寸由外层浮层统一驱动。
    const imageWrapper = createElement('div')
      .css('position', 'absolute')
      .css('bottom', 0)
      .css('width', '100%')
      .css('height', '100%')
      .child(this.image);
    this.content.child(imageWrapper);
  }

  /**
   * 返回保存富文本布局和偏移量所需的选项。
   * @returns {{id: string, offset: Array<number>, type: string}} 富文本图层描述。
   */
  getImgOptions() {
    return { id: this.id, offset: [this.offsetX, this.offsetY], type: 'richText' };
  }

  /**
   * 返回图层类别。
   * @returns {string} 固定为 richText。
   */
  getLayerType() { return 'richText'; }

  /**
   * 将已经生成的快照图按分页坐标绘制到导出画布。
   * @param {CanvasRenderingContext2D} context 目标画布上下文。
   * @param {number} scale 画布缩放倍率。
   * @param {object} [offset] 分页坐标偏移 x/y。
   * @param {object} [margin] 页边距 l/t。
   * @param {Function} fetchImage 图片代理加载器；本类使用本地快照，不调用该参数。
   * @param {object} [override] 指定分页后的左上角 newLeft/newTop。
   * @returns {Promise<void>} 图片加载并绘制后完成。
   */
  drawImage(context, scale, offset, margin, fetchImage, override) {
    return new Promise((resolve) => {
      if (this.exist === false) {
        resolve();
        return;
      }
      const image = new Image();
      image.src = this.src;
      const width = parseInt(this.containerWidth, 10);
      const height = parseInt(this.containerHeight, 10);
      let left = this.containerLeft;
      let top = this.containerTop;
      if (override && override.newTop != -1 && override.newLeft != -1) {
        left = override.newLeft;
        top = override.newTop;
      }
      let drawLeft = parseInt(left) + (offset ? offset.x : 0) - (margin ? margin.l : 0);
      let drawTop = parseInt(top) + (offset ? offset.y : 0) - (margin ? margin.t : 0);
      if (this.offsetX) drawLeft += Number(this.offsetX);
      if (this.offsetY) drawTop += Number(this.offsetY);
      image.addEventListener('load', () => {
        // 快照右/下边界各减 1 像素，避免相邻页面边缘产生重叠线。
        context.drawImage(
          image,
          this.npx(drawLeft, scale),
          this.npx(drawTop, scale),
          this.npx(width, scale) - 1,
          this.npx(height, scale) - 1,
        );
        resolve();
      });
      image.addEventListener('error', () => {
        console.log('未找到图', this.src);
        resolve();
      });
    });
  }

  /**
   * 创建离屏 iframe，用作 HTML 排版和 html2canvas 截图上下文。
   * @returns {HTMLIFrameElement} 已追加到文档、宽度为 0 的 iframe。
   */
  createWin() {
    const iframe = window.document.createElement('iframe');
    iframe.id = this.iframeId;
    iframe.src = `${new Date().getTime()}`;
    iframe.style = 'border: 0px;position: absolute;overflow: auto;width: 0;height: 0;';
    window.document.body.appendChild(iframe);
    iframe.doc = null;
    iframe.onload = () => console.log('oniframeloadok');
    iframe.doc = iframe.contentDocument
      ? iframe.contentDocument
      : iframe.contentWindow ? iframe.contentWindow.document : iframe.document;
    return iframe;
  }

  /**
   * 打开浏览器新窗口，返回旧代码所使用的窗口和文档包装。
   * @returns {{contentWindow: Window, doc: Document}} 新窗口及其文档。
   */
  createNewWindow() {
    const popup = window.open();
    return { contentWindow: popup, doc: popup.document };
  }

  /**
   * 在临时 iframe 中写入 HTML、按只读换行状态更新行高并截图回填图片。
   * @param {string} html 原始或 URI 编码的 HTML 文本。
   * @param {number|string} width 目标宽度。
   * @param {number|string} height 初始目标高度。
   * @returns {void}
   */
  setImageSrc(html, width, height) {
    const frame = this.createWin();
    frame.doc.open();
    // 旧宿主可能传入 escape/encodeURIComponent 后的 HTML；失败时按原文写入。
    const bodyHtml = decodeHtmlSource(html);
    const documentHtml = `<html>
                     <head>
                       <title></title>
                       <style>*{margin:0;padding:0;}</style>
                     </head>
                    <body style="margin:0;width:${width}px;">
                    ${bodyHtml}
                    </body>
                </html>`;
    frame.doc.write(documentHtml);
    frame.doc.close();
    this.win = frame.contentWindow || frame;
    this.doc = frame.doc;
    let containerHeight = height;
    const data = pendingSheet.data;
    // 只读单元格启用自动换行时，以正文实际高度为准并回写行高；空行高直接采用正文高度。
    if (data.settings.readOnly && data.getCellStyleOrDefault(this.ri, this.ci).textwrap) {
      containerHeight = this.win.document.body.offsetHeight;
      const rowHeight = data.rows.getHeight(this.ri);
      if (rowHeight) {
        if (rowHeight < containerHeight) {
          data.rows.setHeight(this.ri, containerHeight);
          this.el.css('height', `${containerHeight}px`);
        }
      } else {
        data.rows.setHeight(this.ri, containerHeight);
        this.el.css('height', `${containerHeight}px`);
      }
    }
    this.containerHeight = containerHeight;
    this.containerWidth = width;
    // 截图保留 JPEG 最高质量参数 1；完成后移除临时 iframe，避免页面累积隐藏节点。
    html2canvas(this.win.document.querySelector('body'), {
      width,
      height: containerHeight,
    }).then((canvas) => {
      const snapshot = canvas.toDataURL('image/jpeg', 1);
      this.src = snapshot;
      this.image.attr('src', snapshot);
      this.addImageLoadEvent(width, String(containerHeight));
      document.body.removeChild(frame);
    });
  }

  /**
   * 快照图加载后记录原始尺寸并重新计算图层占用的行列。
   * @param {number|string} width 快照目标宽度，保留参数兼容旧调用。
   * @param {number|string} height 快照目标高度，保留参数兼容旧调用。
   * @returns {void}
   */
  addImageLoadEvent(width, height) {
    this.image.on('load', () => {
      this.naturalWidth = `${this.image.el.naturalWidth}px`;
      this.naturalHeight = `${this.image.el.naturalHeight}px`;
      this.resetLayerSize();
    });
  }
}
