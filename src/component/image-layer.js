/**
 * 图片浮层：负责单元格图片的地址解析、屏幕加载、缩放适配、上传替换以及
 * 打印/画布导出。继承 OverlayLayer，沿用其选中、缩放与拖动契约，图片数据
 * 最终由宿主保存的 src 及偏移量决定。
 */
import { createElement } from './element.js';
import OverlayLayer from './overlay-layer.js';
import { IMAGE_PATH as imagePath } from '../config/endpoints.js';
import { uploadFile } from '../core/app-utils.js';

/**
 * 构造图片导出/代理加载所需的地址；非 HTTP 图片沿用宿主资源前缀。
 * @param {ImageLayer} layer 当前图片浮层。
 * @param {string} source 原始图片地址。
 * @param {boolean} [cacheBust=false] 是否对远端地址追加时间戳。
 * @returns {string} 可直接加载的 URL。
 */
function resolveRenderUrl(layer, source, cacheBust = false) {
  if (source.startsWith('http')) {
    return cacheBust ? `${source}?time=${new Date().getTime()}` : source;
  }
  return `${layer.domain}${layer.viewUrl}/${layer.src}`;
}

export default class ImageLayer extends OverlayLayer {
  /**
   * 创建图片容器并初始化右键菜单、上传输入框和导出参考图能力。
   * @param {object} options 图片图层构造参数。
   * @param {string} options.domain 资源服务器源地址。
   * @param {string} [options.viewLocalImage] 本地图片资源前缀。
   * @param {string} [options.src] 图片来源地址或相对路径。
   * @param {number|string} [options.top=50] 初始上边距。
   * @param {number|string} [options.left=50] 初始左边距。
   * @param {number|string} [options.width] 初始宽度。
   * @param {number|string} [options.height] 初始高度。
   * @param {boolean} [options.isBackend] 是否处于打印背景模式。
   * @param {boolean} [options.isBackendImg] 是否处于图片背景模式。
   * @param {boolean} [options.commonBackend] 是否已应用通用背景样式。
   * @param {object} [options.toolbar] 宿主工具栏引用。
   * @returns {void}
   */
  constructor(options) {
    let { top, left } = options;
    const { domain, viewLocalImage, src, width, height, isBackend, isBackendImg, commonBackend, toolbar } = options;
    if (!top && top != 0) top = 50;
    if (!left && left != 0) left = 50;
    super({ type: 'img', top, left, width, height });
    this.domain = domain;
    this.viewUrl = viewLocalImage || imagePath;
    this.isBackend = isBackend;
    this.isBackendImg = isBackendImg;
    this.commonBackend = commonBackend;
    this.toolbar = toolbar;
    this.image = createElement('img').attr('crossOrigin', 'Anonymous');
    this.setImageSrc(src, width, height);
    // 图片容器贴近内容区底部，加载事件再按原始尺寸修正容器高度。
    const imageWrapper = createElement('div')
      .css('position', 'absolute')
      .css('bottom', 0)
      .css('width', '100%')
      .css('height', '100%')
      .child(this.image);
    this.content.child(imageWrapper);
    this.initMenu();
    this.uploadUrl = '';
    this.initUploadInput();
  }

  /**
   * 返回保存图层布局与偏移所需的图片选项。
   * @returns {{id: string, offset: Array<number>, type: string}} 图片图层描述。
   */
  getImgOptions() {
    return { id: this.id, offset: [this.offsetX, this.offsetY], type: 'img' };
  }

  /**
   * 序列化图片图层供保存和重新加载使用。
   * @returns {object|false} 图层存在时为持久化字段，已删除时为 false。
   */
  getJsonData() {
    if (this.exist !== true) return false;
    return {
      row: this.row,
      col: this.col,
      colspan: this.colspan,
      rowspan: this.rowspan,
      width: this.containerWidth,
      height: this.containerHeight,
      src: this.src,
      isBackend: this.isBackend,
      isBackendImg: this.isBackendImg,
      commonBackend: this.commonBackend,
      layer_id: this.id,
      offsetX: this.offsetX,
      offsetY: this.offsetY,
    };
  }

  /**
   * 返回图层类型。
   * @returns {string} 固定为 img。
   */
  getLayerType() { return 'img'; }

  /**
   * 返回固定图片层的宿主绘制描述，供旧导出链路直接绘制。
   * @returns {object|false} 存在且固定时返回尺寸与绝对地址，否则 false。
   */
  getDrawObject() {
    if (this.exist === true && this.fixed === true) {
      return {
        width: this.containerWidth,
        height: this.containerHeight,
        top: parseInt(this.containerTop, 10) + 2,
        left: parseInt(this.containerLeft, 10) + 2,
        src: this.src,
        absrc: `${this.domain}${this.viewUrl}/${this.src}`,
      };
    }
    return false;
  }

  /**
   * 在目标画布上绘制图片；解码失败时通过宿主加载器重试一次。
   * @param {CanvasRenderingContext2D} context 目标画布上下文。
   * @param {number} scale 画布缩放倍率。
   * @param {object} [offset] 分页坐标偏移 x/y。
   * @param {object} [margin] 页边距 l/t。
   * @param {Function} fetchImage 远端图片代理加载器，返回 {data:{success,result}}。
   * @param {object} [override] 指定分页位置 newLeft/newTop。
   * @returns {Promise<void>} 绘制完成后完成。
   */
  drawImage(context, scale, offset, margin, fetchImage, override) {
    return new Promise((resolve) => {
      if (this.exist === false) {
        resolve();
        return;
      }
      const image = new Image();
      image.crossOrigin = 'Anonymous';
      const imageUrl = resolveRenderUrl(this, this.src || '', true);
      image.src = imageUrl;
      const width = parseInt(this.containerWidth, 10);
      const height = parseInt(this.containerHeight, 10);
      image.width = width;
      image.height = height;
      let left = this.containerLeft;
      let top = this.containerTop;
      // 分页后覆盖位置时以新的页内坐标为准，否则沿用当前视图坐标。
      if (override && override.newTop != -1 && override.newLeft != -1) {
        left = override.newLeft;
        top = override.newTop;
      }
      let drawLeft = parseInt(left) + (offset ? offset.x : 0) - (margin ? margin.l : 0);
      let drawTop = parseInt(top) + (offset ? offset.y : 0) - (margin ? margin.t : 0);
      if (this.offsetX) drawLeft += Number(this.offsetX);
      if (this.offsetY) drawTop += Number(this.offsetY);
      // 套打背景需要从画布上边偏移 25px，保留该业务约定的旧行为。
      if (this.isBackend) drawTop = -25;
      image.addEventListener('load', () => {
        context.drawImage(
          image,
          this.npx(drawLeft, scale),
          this.npx(drawTop, scale),
          this.npx(width, scale),
          this.npx(height, scale),
        );
        this.fillImageBorder(context, drawLeft, drawTop, width, height, scale);
        resolve();
      });
      image.addEventListener('error', () => {
        // 跨域原图失败时经宿主转换地址，转换后仍按同一套坐标绘制。
        fetchImage(imageUrl).then((response) => {
          const payload = response.data;
          if (payload.success) {
            const retryUrl = `${this.domain}/${this.viewUrl}/${payload.result}`;
            const retryImage = new Image();
            retryImage.src = retryUrl;
            retryImage.crossOrigin = 'Anonymous';
            retryImage.onload = () => {
              context.drawImage(
                retryImage,
                this.npx(drawLeft, scale),
                this.npx(drawTop, scale),
                this.npx(width, scale),
                this.npx(height, scale),
              );
              this.fillImageBorder(context, drawLeft, drawTop, width, height, scale);
              this.beginLine = -1;
              resolve();
            };
          } else {
            resolve();
          }
        }).catch(() => {
          console.log('未找到图', imageUrl);
          resolve();
        });
      });
    });
  }

  /**
   * 为导出图片描一层极淡的边界，便于区分不同图层。
   * @param {CanvasRenderingContext2D} context 目标画布上下文。
   * @param {number} left 左边距。
   * @param {number} top 上边距。
   * @param {number} width 宽度。
   * @param {number} height 高度。
   * @param {number} scale 画布缩放倍率。
   * @returns {void}
   */
  fillImageBorder(context, left, top, width, height, scale) {
    context.save();
    context.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    context.rect(this.npx(left, scale), this.npx(top, scale), this.npx(width, scale), this.npx(height, scale));
    context.stroke();
    context.restore();
  }

  /**
   * 读取图片并生成 Base64 导出结果；加载失败时先经由宿主图片代理重试。
   * @param {Function} fetchImage 远端图片代理加载器，入参为原始图片地址并返回 {data:{success,result}}。
   * @returns {Promise<{id: string, base64: string}|undefined>} Base64 结果；不存在或重试失败时无值。
   */
  getBase64(fetchImage) {
    return new Promise((resolve) => {
      if (this.exist === false) {
        resolve();
        return;
      }
      const image = new Image();
      image.crossOrigin = 'anonymous';
      const imageUrl = resolveRenderUrl(this, this.src || '', true);
      image.src = imageUrl;
      const width = parseInt(this.containerWidth, 10);
      const height = parseInt(this.containerHeight, 10);
      image.width = width;
      image.height = height;
      image.addEventListener('load', () => {
        resolve(this.getImageObject(image, width, height));
      });
      image.addEventListener('error', () => {
        fetchImage(imageUrl).then((response) => {
          const payload = response.data;
          if (payload.success) {
            const retryUrl = `${this.domain}${this.viewUrl}/${payload.result}`;
            const retryImage = new Image();
            retryImage.src = retryUrl;
            retryImage.crossOrigin = 'anonymous';
            retryImage.onload = () => {
              resolve(this.getImageObject(retryImage, retryImage.width, retryImage.height));
            };
          } else {
            resolve();
          }
        });
      });
    });
  }

  /**
   * 将已加载图片绘制到临时画布并导出 PNG Base64。
   * @param {HTMLImageElement} image 已加载图片。
   * @param {number} width 目标画布宽度。
   * @param {number} height 目标画布高度。
   * @returns {{id: string, base64: string}} 图层标识和 PNG 数据地址。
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
   * 为套打底层构造图片尺寸和地址，供图片代理转换为可直接绘制的资源。
   * @param {Function} fetchImage 图片代理加载器。
   * @param {boolean} [override] 是否将切到画布原点偏移；真值时上下左右偏移均为 0。
   * @returns {Promise<object>} 绘制尺寸、位置、原地址和可用地址。
   */
  getBackendDrawBox(fetchImage, override) {
    const box = {
      width: Number(this.containerWidth),
      height: Number(this.containerHeight),
      top: override ? 0 : 25,
      left: override ? 0 : 60,
      src: this.src,
    };
    return new Promise((resolve) => {
      if (box.src.startsWith('http')) {
        fetchImage(this.src).then((response) => {
          const payload = response.data;
          if (payload.success) {
            let result = payload.result;
            // 代理地址可能使用 Windows 反斜杠或前导斜杠，统一成相对 URL 路径。
            if (result.indexOf('\\') >= 0) result = result.replace(new RegExp('\\\\', 'g'), '/');
            if (result.indexOf('/') == 0) result = result.substring(1);
            box.absrc = `${this.domain}${this.viewUrl}/${result}`;
          } else {
            box.absrc = this.src;
          }
          resolve(box);
        });
      } else {
        box.absrc = `${this.domain}${this.viewUrl}/${this.src}`;
        resolve(box);
      }
    });
  }

  /**
   * 创建隐藏文件输入控件并监听图片选择。
   * @returns {void}
   */
  initUploadInput() {
    this.uploadInput = createElement('input')
      .attr('type', 'file')
      .hide()
      .on('change', (event) => this.onFileChange(event));
    this.content.child(this.uploadInput);
  }

  /**
   * 上传选择的图片，并用服务端返回地址替换当前图片。
   * @param {Event} event 文件输入 change 事件。
   * @returns {void}
   */
  onFileChange(event) {
    const file = event.target.files[0];
    uploadFile(file, this.uploadUrl).then((response) => {
      this.setImageSrc(response.message, this.containerWidth, this.containerHeight);
    }).catch((error) => {
      console.error(error);
    });
  }

  /**
   * 设置图片来源、屏幕显示样式，并在只读模式下接入图片查看器。
   * @param {string} src 图片地址。
   * @param {number|string} width 目标宽度。
   * @param {number|string} height 目标高度。
   * @returns {void}
   */
  setImageSrc(src, width, height) {
    this.src = src;
    let imageUrl = src || '';
    if (!imageUrl.startsWith('http')) {
      imageUrl = `${this.domain}${this.viewUrl}/${src}`;
    }
    this.image.attr('src', imageUrl);
    this.addImageLoadEvent(width, height);
    if (window.xs.data.settings.readOnly && !this.isBackend) {
      this.image.el.addEventListener('click', () => {
        if (window.xs?.sheet?.uiViewApp) window.xs.sheet.uiViewApp.viewerImg([imageUrl]);
      }, false);
      this.image.el.addEventListener('mousedown', (event) => {
        event.preventDefault();
      });
      this.image.css('pointer-events', 'auto').css('cursor', 'default');
    }
  }

  /**
   * 记录上传目标地址并打开文件选择框。
   * @param {string} url 上传接口地址。
   * @returns {void}
   */
  updateImage(url) {
    this.uploadUrl = url;
    this.uploadInput.el.click();
  }

  /**
   * 图片加载后记录原始尺寸，按目标区域适配并返回由单元格计算尺寸和跨行跨列。
   * @param {number|string} [width] 目标宽度。
   * @param {number|string} [height] 目标高度。
   * @returns {void}
   */
  addImageLoadEvent(width, height) {
    this.image.on('load', () => {
      this.naturalWidth = `${this.image.el.naturalWidth}px`;
      this.naturalHeight = `${this.image.el.naturalHeight}px`;
      const imageIsNarrower = this.image.el.naturalWidth < Number(width || 0);
      const imageIsShorter = this.image.el.naturalHeight < Number(height || 0);
      if (height) {
        this.el
          .css('width', this.formatPx(Number(width.replace('px', ''))))
          .css('height', this.formatPx(Number(height.replace('px', ''))));
        this.containerHeight = height;
        this.containerWidth = width;
      } else {
        this.el.css('width', this.naturalWidth).css('height', this.naturalHeight);
        this.containerHeight = this.naturalHeight;
        this.containerWidth = this.naturalWidth;
      }
      if (imageIsNarrower === true) {
        this.el.css('width', this.naturalWidth);
        this.containerWidth = this.naturalWidth;
        this.image.css('width', 'auto');
      }
      if (imageIsShorter === true) {
        this.el.css('height', this.naturalHeight);
        this.containerHeight = this.naturalHeight;
        this.image.css('height', 'auto');
        if (height) {
          const overflowHeight = Number(height) - this.image.el.naturalHeight - 3;
          if (overflowHeight > 0) {
            // 图片被拉伸后顶部留白，按多出的高度居中调整容器 top。
            const containerTop = this.el.css('top');
            const adjustedTop = Number(containerTop.replace('px', '')) + overflowHeight / 2;
            this.el.css('top', `${adjustedTop}px`);
          }
        }
      }
      this.resetLayerSize();
      if (this.isBackend || this.isBackendImg) {
        // 打印背景与首页背景使用略不同的负偏移，旧实现按路由是否含 index 区分。
        if (window.location.pathname.includes('index')) {
          if (this.isBackend) this.setBackend('-1px', '0px');
          else this.setBackendImg('-20px', '-10px');
        } else if (this.isBackend) {
          this.setBackend('-1px', '0px');
        } else {
          this.setBackendImg('-20px', '-12.5px');
        }
      }
    });
  }

  /**
   * 为服务端打印加载图片并返回已解码节点，必要时经代理重试。
   * @param {Function} fetchImage 图片代理加载器。
   * @returns {Promise<HTMLImageElement|undefined>} 加载完成的图片；不存在或失败时无值。
   */
  getPrintImage(fetchImage) {
    return new Promise((resolve) => {
      if (this.exist === false) {
        resolve();
        return;
      }
      const image = new Image();
      image.crossOrigin = 'Anonymous';
      const imageUrl = resolveRenderUrl(this, this.src || '', true);
      image.src = imageUrl;
      const width = parseInt(this.containerWidth, 10);
      const height = parseInt(this.containerHeight, 10);
      image.width = width;
      image.height = height;
      image.addEventListener('load', () => resolve(image));
      image.addEventListener('error', () => {
        fetchImage(imageUrl).then((response) => {
          const payload = response.data;
          if (payload.success) {
            const retryImage = new Image();
            retryImage.src = `${this.domain}/${this.viewUrl}/${payload.result}`;
            retryImage.crossOrigin = 'Anonymous';
            retryImage.onload = () => resolve(retryImage);
          } else {
            resolve();
          }
        }).catch(() => {
          console.log('未找到图', imageUrl);
          resolve();
        });
      });
    });
  }
}
