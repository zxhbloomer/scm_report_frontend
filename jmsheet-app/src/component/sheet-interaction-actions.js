import { clearSheetClipboard } from './sheet-range-actions.js';
import { refreshVerticalScrollbar, refreshHorizontalScrollbar } from './sheet-viewport.js';
import { parseScaledPixels } from '../render/device-pixel.js';

/**
 * 当指针靠近工作表视口左边缘或右边缘时，按固定步长移动水平滚动条。
 *
 * 仅在水平滚动条可见时处理；左侧要求滚轮位置不超过列索引宽度加 50，右侧使用窗口客户区边界。
 * @this {object} 当前工作表实例，提供 data 与 horizontalScrollbar。
 * @param {MouseEvent} event 触发滚动的指针事件，使用 offsetX。
 * @returns {void}
 */
export function scrollHorizNearViewportEdge(event) {
  const scrollElement = this.horizontalScrollbar.el.el;
  const pointerX = event.offsetX;
  // 保留旧实现：元素为 null 时仍继续读取样式与滚动位置，让缺失的宿主依赖显式失败。
  if (scrollElement?.style.display === 'none') return;
  const sheetLeft = document.querySelector('#jm-sheet-wrapper').getBoundingClientRect().left;
  const indexWidth = this.data.cols.indexWidth;
  const scrollLeft = scrollElement.scrollLeft;
  if (pointerX + sheetLeft >= document.documentElement.clientWidth - 50) {
    this.horizontalScrollbar.move({ left: scrollLeft + 100 });
  } else if (scrollLeft !== 0 && pointerX <= indexWidth + 50) {
    this.horizontalScrollbar.move({ left: scrollLeft - 100 });
  }
}

/**
 * 按选中区域相对于可见表格的半区位置，重新定位编辑器并切换其上下展开方向。
 * @this {object} 当前工作表实例。
 * @returns {void}
 */
export function positionEditorAtSelection() {
  const selectedRect = this.data.getSelectedRect();
  const tableOffset = this.getTableOffset();
  const direction = selectedRect.top > tableOffset.height / 2 ? 'bottom' : 'top';
  this.editor.setOffset(selectedRect, direction);
}

/**
 * 激活当前选中单元格，同步编辑器数据和校验器，并清除旧剪贴板标记。
 * @this {object} 当前工作表实例。
 * @param {object} [options={}] 传给编辑器的附加选项。
 * @returns {void}
 */
export function activateSelectedCell(options = {}) {
  positionEditorAtSelection.call(this);
  this.editor.setCell(this.data.getSelectedCell(), this.data.getSelectedValidator(), options);
  clearSheetClipboard.call(this);
}

/**
 * 激活当前选中的浮动图层，将其数据交给编辑器并清除剪贴板标记。
 * @this {object} 当前工作表实例。
 * @returns {void}
 */
export function activateSelectedLayer() {
  positionEditorAtSelection.call(this);
  this.editor.setCellLayer(this.data.getSelectedCell());
  clearSheetClipboard.call(this);
}

/**
 * 根据已选中单元格的显示类型，选中关联的图片、码或图表图层并向宿主发送其配置。
 *
 * 图片文本若仍是旧 #{...} 或 ${...} 模板则保留图层激活状态；最终按 rendered 标识定位图层。
 * @this {object} 当前工作表实例。
 * @param {object} cell 当前单元格，提供 text、display、rendered 和可选 config。
 * @returns {void}
 */
export function selectLayerForCellRendering(cell) {
  const data = this.data;
  let text = cell.text;
  let activateLayer = true;
  if (text && cell.display === 'img') {
    text = String(text + '').trim();
    if (text.startsWith('#{') || text.startsWith('${')) activateLayer = false;
  }
  if (activateLayer) activateSelectedLayer.call(this);
  if (!this.table.cellLayerList || this.table.cellLayerList.length === 0) return;
  for (const layer of this.table.cellLayerList) {
    if (layer.getLayerId() != cell.rendered) continue;
    if (cell.display === 'img') {
      this.onSelectChart(layer.getImgOptions());
    } else if (cell.display === 'qrcode' || cell.display === 'barcode') {
      const codeInfo = cell.config
        ? Object.assign({}, layer.getCodeInfo(), data.displayConfig[cell.config])
        : layer.getCodeInfo();
      this.onSelectChart(codeInfo);
    } else if (cell.display === 'chart') {
      this.onSelectChart(layer.getChartOptions());
    }
    break;
  }
}

/**
 * 将工作表的滚动偏移同步给所有浮动图层。
 * @this {object} 当前工作表实例。
 * @param {number} offset 当前滚动坐标。
 * @param {boolean} isVertical 是否来自垂直滚动。
 * @returns {void}
 */
export function scrollLayersWithSheet(offset, isVertical) {
  if (!this.layerList || this.layerList.length === 0) return;
  for (const layer of this.layerList) layer.scrollMove(offset, isVertical);
}

/**
 * 垂直滚动工作表，渲染完成后延迟同步图层、查找高亮与所有嵌入视图。
 * @this {object} 当前工作表实例。
 * @param {number} delta 传给底层数据的垂直滚动量。
 * @returns {void}
 */
export function scrollSheetVerticallyBy(delta) {
  const sheet = this;
  const data = this.data;
  const table = this.table;
  const selector = this.selector;
  /**
   * 垂直滚动数据就绪后重置选区偏移、重定位编辑器并等待表格渲染。
   * @returns {void}
   */
  function onVerticalScroll() {
    selector.resetBRLAreaOffset();
    data.getSelectedRect();
    positionEditorAtSelection.call(sheet);
    /**
     * 渲染完成后注册宿主同步任务。
     * @returns {void}
     */
    function afterRender() {
      /**
       * 在旧实现固定的 15ms 延迟后更新图层、查找高亮及嵌入视图。
       * @returns {void}
       */
      function syncEmbeddedViews() {
        scrollLayersWithSheet.call(sheet, parseInt(data.scroll.y, 10), true);
        sheet.findHighlight.scrollMove();
        if (sheet.fillFormView != null) sheet.fillFormView.handlePageScroll();
        if (sheet.fillFormDesign != null) sheet.fillFormDesign.handlePageScroll();
        if (sheet.UiView != null) sheet.UiView.handlePageScroll();
      }
      setTimeout(syncEmbeddedViews, 15);
    }
    table.render().then(afterRender);
  }
  data.scrolly(delta, onVerticalScroll);
}

/**
 * 水平滚动工作表，渲染完成后延迟同步图层、查找高亮与所有嵌入视图。
 * @this {object} 当前工作表实例。
 * @param {number} delta 传给底层数据的水平滚动量。
 * @returns {void}
 */
export function scrollSheetHorizontallyBy(delta) {
  const sheet = this;
  const data = this.data;
  const table = this.table;
  const selector = this.selector;
  /**
   * 水平滚动数据就绪后重置选区偏移、重定位编辑器并等待表格渲染。
   * @returns {void}
   */
  function onHorizontalScroll() {
    selector.resetBRTAreaOffset();
    positionEditorAtSelection.call(sheet);
    /**
     * 渲染完成后注册宿主同步任务。
     * @returns {void}
     */
    function afterRender() {
      /**
       * 在旧实现固定的 15ms 延迟后更新图层、查找高亮及嵌入视图。
       * @returns {void}
       */
      function syncEmbeddedViews() {
        scrollLayersWithSheet.call(sheet, parseInt(data.scroll.x, 10), false);
        sheet.findHighlight.scrollMove();
        if (sheet.fillFormView != null) sheet.fillFormView.handlePageScroll();
        if (sheet.fillFormDesign != null) sheet.fillFormDesign.handlePageScroll();
        if (sheet.UiView != null) sheet.UiView.handlePageScroll();
      }
      setTimeout(syncEmbeddedViews, 15);
    }
    table.render().then(afterRender);
  }
  data.scrollx(delta, onHorizontalScroll);
}

/**
 * 列宽改变后把所有受影响的单元格图层尺寸提交给表格。
 * @this {object} 当前工作表实例。
 * @param {number} columnIndex 列索引。
 * @returns {void}
 */
export function resizeCellLayersForColumn(columnIndex) {
  const layerSizes = this.data.getCellLayerSizeByCol(columnIndex);
  if (layerSizes && layerSizes.length > 0) this.table.changeCellLayerSize(layerSizes);
}

/**
 * 行高改变后把所有受影响的单元格图层尺寸提交给表格。
 * @this {object} 当前工作表实例。
 * @param {number} rowIndex 行索引。
 * @returns {void}
 */
export function resizeCellLayersForRow(rowIndex) {
  const layerSizes = this.data.getCellLayerSizeByRow(rowIndex);
  if (layerSizes && layerSizes.length > 0) this.table.changeCellLayerSize(layerSizes);
}

/**
 * 同步合并单元格起点行对应的高度，使跨行合并后的单元格缓存与应用计算矩形一致。
 * @this {object} 当前工作表实例。
 * @param {number} rowIndex 发生变化或需要同步的行索引。
 * @returns {void}
 */
export function syncMergedRowHeights(rowIndex) {
  const data = this.data;
  const merges = data.merges._;
  // 保留旧实现：缺失合并集合时直接调用 forEach，让异常的宿主数据结构显式失败。
  const affectedMerges = [];
  /**
   * @param {object} merge 合并区域；收集其起止行列覆盖当前行的项。
   * @returns {void}
   */
  function collectAffectedMerge(merge) {
    if (rowIndex >= merge.sri && rowIndex <= merge.eri) affectedMerges.push(merge);
  }
  merges.forEach(collectAffectedMerge);
  if (affectedMerges.length === 0) return;
  /**
   * @param {object} merge 受影响的合并区域；同步其起点单元格的高度缓存。
   * @returns {void}
   */
  function syncMergedCellHeight(merge) {
    const startRow = merge.sri;
    const startColumn = merge.sci;
    data.rows._[startRow].cells[startColumn].height = data.cellRect(startRow, startColumn).height;
  }
  affectedMerges.forEach(syncMergedCellHeight);
}

/**
 * 应用行高调整：打印模式同步打印区域高度，表格模式更新行高、合并缓存、视图与滚动条。
 * @this {object} 当前工作表实例。
 * @param {{print?: boolean, ri: number}} target 调整目标；print 为真时表示打印高度。
 * @param {number} delta 高度增量。
 * @returns {void}
 */
export function resizeSheetRowHeight(target, delta) {
  if (target.print === true) {
    const nextHeight = Number(this.data.printElHeight) + delta;
    if (nextHeight <= 25) {
      this.custTip('打印区域太小了,操作返回!');
    } else {
      this.data.changeElHeight(nextHeight);
      this.table.changePrintLine(this.data.printElWidth, this.data.printElHeight);
    }
    return;
  }
  const rowIndex = target.ri;
  this.data.rows.setHeight(rowIndex, delta);
  resizeCellLayersForRow.call(this, rowIndex);
  syncMergedRowHeights.call(this, rowIndex);
  this.table.render();
  this.selector.resetAreaOffset();
  refreshVerticalScrollbar(this);
  positionEditorAtSelection.call(this);
}

/**
 * 应用列宽调整：打印模式同步打印区域宽度，表格模式更新列宽、图层、视图与滚动条。
 * @this {object} 当前工作表实例。
 * @param {{print?: boolean, ci: number}} target 调整目标；print 为真时表示打印宽度。
 * @param {number} delta 宽度增量。
 * @returns {void}
 */
export function resizeSheetColumnWidth(target, delta) {
  if (target.print === true) {
    const nextWidth = Number(this.data.printElWidth) + delta;
    if (nextWidth <= 100) {
      this.custTip('打印区域太小了,操作返回!');
    } else {
      this.data.changeElWidth(nextWidth);
      this.table.changePrintLine(this.data.printElWidth, this.data.printElHeight);
    }
    return;
  }
  const columnIndex = target.ci;
  this.data.cols.setWidth(columnIndex, delta);
  resizeCellLayersForColumn.call(this, columnIndex);
  this.table.render();
  this.selector.resetAreaOffset();
  refreshHorizontalScrollbar(this);
  positionEditorAtSelection.call(this);
}
