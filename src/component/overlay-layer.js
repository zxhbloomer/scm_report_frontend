/**
 * 积木浮层的通用叠层基类。
 *
 * 负责创建可选中、拖动、八方向缩放、旋转和打印定位的绝对定位容器；图片、图表、
 * 富文本等具体图层通过继承补充内容与绘制逻辑。旧核心的 `Ua` 实现还原为原生类，
 * 保留既有方法名、回调和全局表对象契约。
 */
import { createElement } from './element.js';
import { uniqueId } from '../core/app-utils.js';
import LayerMenu from './layer-menu.js';

export default class OverlayLayer {
  /**
   * 创建积木容器、内容节点、八个缩放手柄、整体拖动手柄和默认菜单。
   * @param {object} options 图层配置。
   * @param {string} options.type 图层类型，写入容器类名并作为事件数据。
   * @param {number|string} options.top 初始纵坐标。
   * @param {number|string} options.left 初始横坐标。
   * @param {number|string} [options.width] 容器宽度，未提供时按 0 初始化。
   * @param {number|string} [options.height] 容器高度，未提供时按 0 初始化。
   * @returns {void}
   */
  constructor(options) {
    const { type, top, left, width, height } = options;
    this.type = type;
    this.id = uniqueId();
    this.containerWidth = width || 0;
    this.containerHeight = height || 0;
    this.src = '';
    this.disabled = false;
    this.dragabled = false;
    this.focus = false;
    this.exist = true;
    this.fixed = false;
    this.moveFlag = false;
    this.mouseDownY = 0;
    this.mouseDownX = 0;
    this.containerTop = top;
    this.containerLeft = left;
    this.mouseDownFlag = -1;
    this.rotateX = 0;
    this.rotateY = 0;
    this.zindex = 999;
    this.circles = {};
    this.content = {};
    this.moveTop = 0;
    this.moveLeft = 0;
    this.selected = false;
    this.ignorePrint = false;
    this.printPage = -1;
    this.printRow = -1;
    this.beginLine = -1;
    this.lastLayer = -1;
    this.moveRow = 0;
    this.rendered = false;
    this.printLastPage = false;
    this.initTop = null;
    this.initLeft = null;
    this.layerMenu = null;
    this.change = function () {};
    this.moveChange = function () {};
    this.configChart = function () {};

    const container = createElement('div', `ty-drag-container ${this.type}`)
      .css('top', this.formatPx(top))
      .css('left', this.formatPx(left))
      .on('click', () => this.focusLayer())
      .attr('id', this.id);
    if (width) {
      container.css('width', `${width}px`).css('height', `${height}px`);
    }
    this.content = createElement('div', 'ty-drag-content');

    // 八个手柄对应上/中/下与左/中/右的交点，索引顺序沿用旧绘制接口。
    const circleWrapper = createElement('div', 'ty-drag-circle');
    const resizeMarkers = [
      ['top-left', 0],
      ['top-center', 1],
      ['top-right', 2],
      ['middle-left', 3],
      ['middle-right', 4],
      ['bottom-left', 5],
      ['bottom-center', 6],
      ['bottom-right', 7],
    ];
    const circles = resizeMarkers.map(([position, direction]) =>
      createElement('div', `cc ${position}`).on('mousedown', (event) => {
        this.mousedown(event, direction);
      }),
    );
    for (const circle of circles) {
      circleWrapper.child(circle);
    }
    this.circles = circleWrapper;
    // 手柄之外的 mover 专门负责整体平移，索引 10 与方向处理表对应。
    const mover = createElement('div', 'ty-drag-mover').on('mousedown', (event) => {
      this.mousedown(event, 10);
    });
    container.children(this.content, this.circles, mover);
    this.mover = mover;
    this.el = container;

    // 拖动过程跨出图层边界后仍需接收事件，因此监听注册在 document 上。
    window.document.addEventListener('mousemove', (event) => this.mousemove(event));
    window.document.addEventListener('mouseup', () => this.stopMove());
    container.on('dblclick', () => {
      if (this.disabled === false) {
        this.change('chart_options', this.getChartOptions());
      }
    });
    this.virtualCellRange = [];
    this.printCellRange = [];
    this.offsetX = 0;
    this.offsetY = 0;
    this.rowspan = 0;
    this.colspan = 0;
  }

  /**
   * 更新图层视口偏移量。
   * @param {number} offsetX 横向偏移。
   * @param {number} offsetY 纵向偏移。
   * @returns {void}
   */
  updateOffset(offsetX, offsetY) {
    console.log('修改偏移量', [offsetX, offsetY]);
    this.offsetX = offsetX;
    this.offsetY = offsetY;
  }

  /**
   * 设置虚拟分页或打印分页对应的单元格范围。
   * @param {Array<Array<number>>} cellRanges 单元格范围列表。
   * @param {boolean} isPrint 是否写入打印范围。
   * @returns {void}
   */
  setVirtualCellRange(cellRanges, isPrint) {
    if (isPrint) {
      this.printCellRange = cellRanges;
    } else {
      this.virtualCellRange = cellRanges;
    }
  }

  /**
   * 根据当前页单元格范围推导视口定位行列。
   * @param {boolean} isPrint 是否读取打印范围。
   * @returns {{row: number, col: number}} 最大行与最小列的定位结果。
   */
  getViewPagePosition(isPrint) {
    let row = 0;
    let col = 9999;
    const ranges = isPrint ? this.printCellRange : this.virtualCellRange;
    if (ranges) {
      for (const range of ranges) {
        if (range[0] > row) row = range[0];
        if (range[1] < col) col = range[1];
      }
      return { row, col };
    }
    return { row: this.designRow, col: this.designCol };
  }

  /**
   * 向虚拟单元格范围追加一项。
   * @param {Array<number>} cellRange 行列范围。
   * @returns {void}
   */
  addCellRange(cellRange) {
    this.virtualCellRange.push(cellRange);
  }

  /**
   * 切换容器的只读样式。
   * @param {boolean} readonly 是否只读。
   * @returns {void}
   */
  changeContainerPadding(readonly) {
    if (readonly === true) this.el.addClass('readonly');
    else this.el.removeClass('readonly');
  }

  /**
   * 更新图层标识及容器 DOM id。
   * @param {string} id 新标识。
   * @returns {void}
   */
  setId(id) {
    this.id = id;
    this.el.attr('id', id);
  }

  /**
   * 禁用图层交互。
   * @returns {void}
   */
  disable() {
    this.disabled = true;
  }

  /**
   * 返回图表配置；普通图层无配置。
   * @returns {Array<never>} 空配置数组。
   */
  getChartOptions() {
    return [];
  }

  /**
   * 固定图层并退出选中/聚焦状态。
   * @returns {void}
   */
  fixedLayer() {
    if (this.disabled === false) {
      this.fixed = true;
      this.el.removeClass('active');
      this.unselect();
      this.toggleFocus(false);
      this.change('fixed');
    }
  }

  /**
   * 选中并聚焦图层。
   * @returns {void}
   */
  focusLayer() {
    if (this.disabled === false) {
      this.fixed = false;
      this.el.addClass('active');
      this.select();
      this.change('selected', this.id);
    }
  }

  /**
   * 记录缩放手柄或拖动区的按压起点。
   * @param {MouseEvent} event 按下事件。
   * @param {number} direction 手柄方向索引；9 为旋转，10 为整体移动。
   * @returns {void}
   */
  mousedown(event, direction) {
    console.log(`鼠标按下事件fixed=${this.fixed}`);
    if (this.fixed === false) {
      this.mouseDownFlag = direction;
      this.dragabled = true;
      this.mouseDownY = event.pageY;
      this.mouseDownX = event.pageX;
      this.getContainerAbs();
      if (direction === 9) {
        // 旋转手柄围绕当前矩形中心计算，不在按下时改变位置。
        this.rotateX = parseInt(this.containerLeft, 10) + parseInt(this.containerWidth, 10) / 2;
        this.rotateY = parseInt(this.containerTop, 10) + parseInt(this.containerHeight, 10) / 2;
      }
    }
  }

  /**
   * 重新计算跨行跨列信息；显式传入正数时直接更新。
   * @param {number} [rowspan] 新的跨行数。
   * @param {number} [colspan] 新的跨列数。
   * @returns {void}
   */
  resetLayerSize(rowspan, colspan) {
    if (rowspan || colspan) {
      if (rowspan && rowspan > 0) this.rowspan = rowspan;
      if (colspan && colspan > 0) this.colspan = colspan;
    } else {
      this.moveChange(
        this.containerTop, this.containerLeft, this.row, this.col,
        this.containerWidth, this.containerHeight, false, (position) => {
          this.rowspan = position.rowspan;
          this.colspan = position.colspan;
        },
      );
    }
  }

  /**
   * 结束一次拖动并提交位置；仅真正移动过时触发宿主回调。
   * @returns {void}
   */
  stopMove() {
    if (this.dragabled === true) {
      console.log('鼠标松开事件');
      this.mouseDownFlag = -1;
      this.dragabled = false;
      this.getContainerAbs();
      if (this.moveFlag === true) {
        this.moveChange(
          this.containerTop, this.containerLeft, this.row, this.col,
          this.containerWidth, this.containerHeight, true, (position) => {
            this.changeLittlePosition(position);
            console.log('小小改变位置1', position);
            this.moveFlag = false;
            this.rowspan = position.rowspan;
            this.colspan = position.colspan;
          },
        );
      }
    }
  }

  /**
   * 按宿主返回的单元格位置回写浮层坐标。
   * @param {object} position 单元格位置及尺寸信息。
   * @returns {void}
   */
  changeLittlePosition(position) {
    const data = window.xs.data;
    let top = position.top;
    let left = position.left;
    const row = position.row;
    const col = position.col;
    // 固定区相对滚动区错开工具栏/行头，偏移量再用于虚拟滚动坐标补偿。
    if (this.fixed === true) {
      top -= 25;
      left -= 60;
    }
    this.containerTop = top + Number(this.offsetY);
    this.containerLeft = left + Number(this.offsetX);
    this.el.css('top', `${this.containerTop}px`).css('left', `${this.containerLeft}px`);
    this.changeLayerHidePosition(data);
    this.row = row;
    this.col = col;
  }

  /**
   * 根据冻结区裁掉进入冻结行列的图层部分。
   * @param {object} data 工作表数据对象。
   * @returns {void}
   */
  changeLayerHidePosition(data) {
    if (this.initTop == null) this.initTop = this.containerTop;
    if (this.initLeft == null) this.initLeft = this.containerLeft;
    const freezeHeight = data.freezeTotalHeight();
    const freezeWidth = data.freezeTotalWidth();
    if (freezeHeight != 0 || freezeWidth != 0) {
      let clipTop = 0;
      let clipLeft = 0;
      // 初始坐标已在冻结区内才可能被遮挡；只有当前坐标越过边界才产生内缩。
      if (this.initTop >= freezeHeight) {
        clipTop = this.containerTop - freezeHeight;
        clipTop = clipTop < 0 ? Math.abs(clipTop) : 0;
      }
      if (this.initLeft >= freezeWidth) {
        clipLeft = this.containerLeft - freezeWidth;
        clipLeft = clipLeft < 0 ? Math.abs(clipLeft) : 0;
      }
      this.content.css('clip-path', `inset(${clipTop}px 0px 0px ${clipLeft}px)`);
    }
  }

  /**
   * 将图层位置吸附到单元格并应用新宽高。
   * @param {object} position 单元格位置与宽高。
   * @returns {void}
   */
  changeCellLayerStyle(position) {
    this.changeLittlePosition(position);
    const { width, height } = position;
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
   * 单次移动过程中的扩展回调。
   * @param {number} direction 当前手柄方向。
   * @returns {void}
   */
  moveCallback(direction) {}

  /**
   * 按手柄方向更新容器几何；缩放期按初始尺寸加位移计算，不立即改容器状态。
   * @param {MouseEvent} event 鼠标移动事件。
   * @returns {void}
   */
  mousemove(event) {
    if (this.dragabled !== true) return;
    console.log('鼠标移动事件');
    this.moveFlag = true;
    const movementY = parseInt(event.pageY, 10) - parseInt(this.mouseDownY, 10);
    const movementX = parseInt(event.pageX, 10) - parseInt(this.mouseDownX, 10);
    const nextTop = movementY + parseInt(this.containerTop, 10);
    const nextLeft = movementX + parseInt(this.containerLeft, 10);
    const direction = this.mouseDownFlag;
    const initialHeight = parseInt(this.containerHeight, 10);
    const initialWidth = parseInt(this.containerWidth, 10);
    if (direction === 0) {
      const height = `${initialHeight - movementY}px`;
      const width = `${initialWidth - movementX}px`;
      if (this.chart) {
        this.chart.el.css('height', height).css('width', width);
        this.chart.resize();
      }
      this.el.css('top', `${nextTop}px`).css('height', height)
        .css('left', `${nextLeft}px`).css('width', width);
    } else if (direction === 1) {
      const height = `${initialHeight - movementY}px`;
      this.el.css('top', `${nextTop}px`).css('height', height);
      if (this.chart) {
        this.chart.el.css('height', height);
        this.chart.resize();
      }
    } else if (direction === 2) {
      const height = `${initialHeight - movementY}px`;
      const width = `${initialWidth + movementX}px`;
      this.el.css('top', `${nextTop}px`).css('height', height).css('width', width);
      if (this.chart) {
        this.chart.el.css('height', height).css('width', width);
        this.chart.resize();
      }
    } else if (direction === 3) {
      const width = `${initialWidth - movementX}px`;
      this.el.css('width', width);
      if (this.chart) {
        this.chart.el.css('width', width);
        this.chart.resize();
        this.el.css('left', `${nextLeft}px`).css('width', width);
      }
    } else if (direction === 4) {
      const width = `${initialWidth + movementX}px`;
      this.el.css('width', width);
      if (this.chart) {
        this.chart.el.css('width', width);
        this.chart.resize();
      }
    } else if (direction === 5) {
      const height = `${initialHeight + movementY}px`;
      const width = `${initialWidth - movementX}px`;
      this.el.css('left', `${nextLeft}px`).css('height', height).css('width', width);
      if (this.chart) {
        this.chart.el.css('height', height).css('width', width);
        this.chart.resize();
      }
    } else if (direction === 6) {
      const height = `${initialHeight + movementY}px`;
      this.el.css('height', height);
      if (this.chart) {
        this.chart.el.css('height', height);
        this.chart.resize();
      }
    } else if (direction === 7) {
      const height = `${initialHeight + movementY}px`;
      const width = `${initialWidth + movementX}px`;
      this.el.css('width', width).css('height', height);
      if (this.chart) {
        this.chart.el.css('height', height).css('width', width);
        this.chart.resize();
      }
    } else if (direction === 10) {
      this.el.css('left', `${nextLeft}px`).css('top', `${nextTop}px`);
    } else if (direction === 9) {
      this.initRotate(event);
    }
    this.moveCallback(direction);
  }

  /**
   * 按鼠标相对旋转中心的极角更新 CSS 旋转角度。
   * @param {MouseEvent} event 鼠标移动事件。
   * @returns {void}
   */
  initRotate(event) {
    console.log('this.rotateX', this.rotateX);
    console.log('this.rotateY', this.rotateY);
    const offsetXFromCenter = parseInt(event.pageX, 10) - this.rotateX;
    const offsetYFromCenter = parseInt(event.pageY, 10) - this.rotateY;
    const ratio = Math.abs(offsetXFromCenter / offsetYFromCenter);
    let angle = Math.atan(ratio) / (2 * Math.PI) * 360;
    // 按四个象限还原 atan 的锐角为方向角；右侧下半区需翻转为 180 度补角。
    if (offsetXFromCenter < 0 && offsetYFromCenter < 0) {
      angle = -angle;
    } else if (offsetXFromCenter < 0 && offsetYFromCenter > 0) {
      angle = -(180 - angle);
    } else if ((offsetXFromCenter > 0 && offsetYFromCenter < 0) ||
      (offsetXFromCenter > 0 && offsetYFromCenter > 0)) {
      angle = 180 - angle;
    }
    this.el.css('transform', `rotate(${angle}deg)`);
  }

  /**
   * 从计算样式读取当前容器的位置和尺寸。
   * @returns {void}
   */
  getContainerAbs() {
    const style = this.el.computedStyle();
    this.containerTop = style.top.replace('px', '');
    this.containerLeft = style.left.replace('px', '');
    this.containerWidth = style.width.replace('px', '');
    this.containerHeight = style.height.replace('px', '');
  }

  /**
   * 清除活动样式。
   * @returns {void}
   */
  reset() {
    this.el.removeClass('active');
  }

  /**
   * 将位置/尺寸格式化为 CSS 像素值。
   * @param {number|string} value 原始值。
   * @returns {number|string} 0、空串或带 px 的字符串。
   */
  formatPx(value) {
    if (value == 0) return 0;
    if (!value) return '';
    const text = String(value);
    return text.indexOf('px') > 0 ? text : `${text}px`;
  }

  /**
   * 将位置/尺寸解析为整数。
   * @param {number|string} value 原始值。
   * @returns {number} 去掉 px 后的整数，空值返回 0。
   */
  initPosition(value) {
    if (!value) return 0;
    const text = String(value);
    return text.indexOf('px') > 0
      ? parseInt(text.replace('px', ''), 10)
      : parseInt(text, 10);
  }

  /**
   * 更新垂直或水平虚拟滚动偏移。
   * @param {number|false} value 新偏移；false 表示只读取不动。
   * @param {boolean} vertical 是否处理纵向偏移。
   * @returns {void}
   */
  scrollMove(value, vertical) {
    if (vertical === true) {
      if (value !== false) this.moveTop = value;
    } else if (value !== false) {
      this.moveLeft = value;
    }
  }

  /**
   * 删除图层并通知宿主；固定层需先解除固定。
   * @returns {void}
   */
  deleteLayer() {
    if (this.fixed === false && this.exist) {
      this.el.el.parentNode.removeChild(this.el.el);
      this.exist = false;
      this.change('delete', this.getLayerId());
    }
  }

  /**
   * 从文档移除图层节点，保留事件分发状态对象。
   * @returns {void}
   */
  deleteCellLayer() {
    if (this.exist) {
      const node = document.getElementById(this.id);
      node.parentNode.removeChild(node);
      this.exist = false;
    }
  }

  /**
   * 设置固定状态。
   * @param {boolean} fixed 是否固定。
   * @returns {void}
   */
  setFixed(fixed) {
    this.fixed = fixed;
  }

  /**
   * 切换聚焦状态并同步滚动区与固定区之间的偏移。
   * @param {boolean} focused 是否聚焦。
   * @returns {void}
   */
  toggleFocus(focused) {
    if (focused === false) {
      this.containerTop = parseInt(this.containerTop, 10) - 25;
      this.containerLeft = parseInt(this.containerLeft, 10) - 60;
    } else {
      this.containerTop = parseInt(this.containerTop, 10) + 25;
      this.containerLeft = parseInt(this.containerLeft, 10) + 60;
    }
    this.el.css('top', `${this.containerTop}px`).css('left', `${this.containerLeft}px`);
  }

  /**
   * 返回供图片导出使用的绘制描述，基类不提供。
   * @returns {boolean} false。
   */
  getDrawObject() { return false; }

  /**
   * 撤销套打底图的公共样式。
   * @returns {void}
   */
  commonCanCelBackend() {
    this.commonBackend = false;
    this.el.el.style.zIndex = 999;
    this.el.el.style.opacity = 1;
  }

  /**
   * 取消图层作为套打底图。
   * @returns {void}
   */
  cancelBackend() {
    this.isBackend = false;
    this.commonCanCelBackend();
  }

  /**
   * 取消图片型套打背景并恢复显示。
   * @returns {void}
   */
  cancelBackendImg() {
    this.isBackendImg = false;
    this.commonCanCelBackend();
    this.el.css('visibility', 'visible');
  }

  /**
   * 将图层设置为半透明、置底、无选中态的套打底图。
   * @param {string} [left='50px'] 底图横向位置。
   * @param {string} [top='17px'] 底图纵向位置。
   * @returns {void}
   */
  commonSetBackend(left = '50px', top = '17px') {
    this.commonBackend = true;
    this.el.css('zIndex', 1);
    this.el.css('top', top);
    this.el.css('left', left);
    this.el.css('width', this.naturalWidth);
    this.el.css('height', this.naturalHeight);
    this.el.removeClass('active');
    const imageNode = this.el.el.getElementsByTagName('img')[0];
    if (imageNode) {
      imageNode.style.height = this.naturalHeight;
      imageNode.style.width = this.naturalWidth;
    }
    this.el.css('opacity', 0.7);
  }

  /**
   * 隐藏图层并请求宿主加载图片型背景。
   * @returns {void}
   */
  setBackendImg() {
    this.isBackendImg = true;
    this.el.css('visibility', 'hidden');
    let imageUrl = this.src || '';
    if (!imageUrl.startsWith('http')) {
      imageUrl = `${this.domain}${this.viewUrl}/${this.src}`;
    }
    // 事件名沿用旧宿主约定的 backgroud 拼写。
    this.change('backgroud', imageUrl);
  }

  /**
   * 将图层设为套打底图。
   * @param {string} [left='50px'] 底图横向位置。
   * @param {string} [top='17px'] 底图纵向位置。
   * @returns {void}
   */
  setBackend(left = '50px', top = '17px') {
    this.isBackend = true;
    this.commonSetBackend(left, top);
  }

  /**
   * 初始化右键操作菜单并绑定各操作。
   * @param {Array<object>} [items] 自定义菜单项，未传时使用默认菜单。
   * @returns {void}
   */
  initMenu(items) {
    const menu = new LayerMenu(items);
    menu.itemClick = (key) => {
      if (key === 'del') {
        this.deleteLayer();
      } else if (key === 'fixed') {
        this.fixedLayer();
      } else if (key === 'config') {
        this.configChart();
      } else if (key === 'backend') {
        this.change('backend', () => {
          this.row = 0;
          this.col = 0;
          this.setBackend('-1px', '0px');
          this.fixed = true;
          window.xs.sheet.onSettingEvent('print-background', this.src);
        });
      } else if (key === 'backendImg') {
        this.setBackendImg();
      } else if (key === 'updateImage') {
        this.change('updateImage');
      }
    };
    this.layerMenu = menu;
    this.el.child(menu.el);
    this.el.on('mousedown', (event) => {
      if (this.dragabled === true && event.buttons === 2) {
        menu.setPosition(event.offsetX, event.offsetY);
      }
    });
  }

  /**
   * 返回可用于打印绘制的矩形。
   * @param {boolean} [force=false] 未固定时是否允许返回。
   * @returns {{width: number, height: number, row: number, col: number}|false} 矩形或 false。
   */
  getLayerRect(force = false) {
    if (!(this.exist === true && (this.fixed === true || force || this.isBackend === true))) {
      return false;
    }
    return {
      width: parseInt(`${this.containerWidth}`.replace('px', ''), 10),
      height: parseInt(`${this.containerHeight}`.replace('px', ''), 10),
      row: this.row,
      col: this.col,
    };
  }

  /**
   * 显示并聚焦容器；图表只读时仅抛出活动通知。
   * @returns {void}
   */
  showContainer() {
    console.log("this.el.css('top'", this.el.css('top'));
    console.log(this.moveTop);
    console.log(this.containerTop);
    if (this.type == 'chart' && this.readOnly) this.change('active', this.id);
    if (this.disabled === false) {
      this.focusLayer();
      this.toggleFocus(true);
      this.scrollMove(false, true);
      this.scrollMove(false, false);
      this.change('active', this.id);
    }
  }

  /**
   * 在导出画布上绘制图层；基类不绘制。
   * @param {CanvasRenderingContext2D} context 目标画布上下文。
   * @param {number} zoom 绘制缩放比例。
   * @param {object} [offset] 额外坐标偏移。
   * @param {object} [margin] 页边距。
   * @param {Function} [fetchImage] 图片地址转换器。
   * @param {object} [override] 待打印分页位置。
   * @returns {Promise<boolean>} 保持旧基类的永不完成占位。
   */
  drawImage(context, zoom, offset, margin, fetchImage, override) {
    return new Promise(() => false);
  }

  /**
   * 初始化图层绑定的设计行列。
   * @param {number} row 行号。
   * @param {number} col 列号。
   * @returns {OverlayLayer} 当前图层。
   */
  initRCPosition(row, col) {
    this.row = row;
    this.col = col;
    this.designRow = row;
    this.designCol = col;
    return this;
  }

  /** @returns {string} 图层标识。 */
  getLayerId() { return this.id; }
  /** @param {boolean} lastPage 是否最后一页。 @returns {void} */
  setPrintLastPage(lastPage) { this.printLastPage = lastPage; }
  /** @returns {boolean} 是否打印到最后一页。 */
  isPrintLastPage() { return this.printLastPage; }
  /** @returns {number} 打印行偏移。 */
  getMoveRow() { return this.moveRow; }
  /** @param {number} row 打印行偏移。 @returns {void} */
  setMoveRow(row) { this.moveRow = row; }
  /** @returns {boolean} 是否已渲染。 */
  getRendered() { return this.rendered; }
  /** @param {boolean} rendered 是否已渲染。 @returns {void} */
  setRendered(rendered) { this.rendered = rendered; }
  /** @returns {number} 当前打印页索引。 */
  getPrintPage() { return this.printPage; }
  /** @param {number} page 打印页索引。 @returns {void} */
  setPrintPage(page) { this.printPage = page; }
  /** @returns {number} 当前打印行索引。 */
  getPrintRow() { return this.printRow; }
  /** @param {number} row 打印行索引。 @returns {void} */
  setPrintRow(row) { this.printRow = row; }
  /** @param {number} line 打印起始行。 @returns {void} */
  setPrintBeginLine(line) { this.beginLine = line; }
  /** @returns {number} 打印起始行。 */
  getPrintBeginLine() { return this.beginLine; }

  /**
   * 将图层标记为选中并加 selected 类。
   * @returns {void}
   */
  select() {
    this.selected = true;
    this.el.addClass('selected');
  }

  /**
   * 清除选中标记和 selected 类。
   * @returns {void}
   */
  unselect() {
    this.selected = false;
    this.el.removeClass('selected');
  }

  /**
   * 将逻辑像素换算为指定倍率下的整数画布像素。
   * @param {number} value 逻辑像素。
   * @param {number} scale 缩放倍率。
   * @returns {number} 画布像素。
   */
  npx(value, scale) { return parseInt(value * scale, 10); }

  /**
   * 尺寸变化钩子，基类无需处理。
   * @param {number} width 新宽度。
   * @param {number} height 新高度。
   * @returns {void}
   */
  changeSize(width, height) {}

  /**
   * 将图层导出为 Base64；基类不实现。
   * @param {number} scale 导出倍率。
   * @returns {Promise<never>} 保持旧基类的永不完成占位。
   */
  getBase64(scale) {
    return new Promise(() => false);
  }

  /**
   * 在文档中查找图层内容图片节点。
   * @returns {HTMLImageElement|null} 图片节点。
   */
  getCellLayerImage() {
    return document.getElementById(this.id).querySelector('img');
  }

  /**
   * 为容器追加类名。
   * @param {string} className 类名。
   * @returns {void}
   */
  addClass(className) {
    this.el.addClass(className);
  }
}
