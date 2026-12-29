// Native Sheet controller reconstructed from the legacy jmsheet entry.
// Host integration points such as window.xs remain explicit browser boundaries.
import { createElement } from './element.js';
import { JM_SHEET_ID } from '../config/endpoints.js';
import { debounce, drawPatternFill, hexToRgba, isPlainObject, isSafari } from '../core/app-utils.js';
import { indexAt } from '../core/alphabet.js';
import { formulas } from '../core/formula.js';
import Toast from '../core/toast.js';
import { FillFormDesign } from '../biz/fill-form-design.js';
import printManagerModule from '../jmsheet/module-138.js';
import TableRenderer from '../render/table-renderer.js';
import Background from './background.js';
import BarcodeLayer from './barcode-layer.js';
import CellFindHighlightBoard from './cell-find-highlight-board.js';
import ContextMenu from './context-menu.js';
import Editor from './editor.js';
import FillFormView from '../biz/fill-form-view.js';
import LineCellModal from './line-cell-modal.js';
import QRCodeLayer from './qrcode-layer.js';
import LoopBlockMenu from './loop-block-menu.js';
import RepeatCountDialog from './repeat-count-dialog.js';
import Resizer from './resizer.js';
import RpBar from './rpbar.js';
import Scrollbar from './scrollbar.js';
import Selectors from './selector.js';
import SortFilter from './sort_filter.js';
import Toolbar from './toolbar.js';
import ValidationCriteriaDialog from './validation-criteria-dialog.js';
import { UiDesignHost, UiViewHost } from './vue-view-hosts.js';
import { activateSelectedLayer, resizeCellLayersForColumn, resizeCellLayersForRow, syncMergedRowHeights } from './sheet-interaction-actions.js';
import { applyCellSelection } from './sheet-pointer-actions.js';
import { runSheetCommand, applyPaginationBarConfig, changeAutoFilter, syncVerticalScrollbarHeight, updateEditorText } from './sheet-command-actions.js';
import { createCellLayer, drawLayersToCanvas, collectSheetExportData } from './sheet-layer-persistence.js';
import { refreshVerticalScrollbar, updatePrintPaper } from './sheet-viewport.js';
import { isPointInLayerRect, refreshSheetLayout, updateSheetGridDimensions } from './sheet-range-actions.js';
import { bindSheetInteractionEvents } from './sheet-event-bindings.js';
import { normalizeSheetData } from './sheet-data-normalizer.js';
import { createChartAtSelection, loadBarcodeLayer, loadChartLayer, loadImageLayer, loadQRCodeLayer, mountImageFromSelection, registerLayer, selectLayerById, setBackendPrintMode } from './sheet-layer-loader.js';
const printManager = printManagerModule.a;
/**
 * 工作表控制器。
 *
 * 统一协调数据模型、表格渲染、选区、工具栏、图层、打印与宿主事件。
 * 旧的 Babel 类工厂与私有迭代辅助已移除；对浏览器宿主 window.xs 的依赖属于显式集成边界。
 */
export default class Sheet {
  /**
   * 初始化工作表控制器：创建数据视图、选择器、工具栏、分页栏、编辑器、图层容器与各弹窗，并绑定交互事件。
   * @param {Element} container - 表格挂载包装器。
   * @param {Object} data - 工作表数据模型实例。
   * @returns {Sheet} 新建的表格实例。
   */
  constructor(container, data) {
    const sheet = this;
    const settings = data.settings;
    const view = settings.view;
    const showToolbar = settings.showToolbar;
    const showContextmenu = settings.showContextmenu;
    const rpBar = settings.rpBar;
    const readOnly = settings.readOnly;
    const previousPage = settings.previousPage;
    this.el = createElement('div', `${JM_SHEET_ID}-sheet`);
    this.layerList = [];
    this.cellLayerList = [];
    this.toolbar = new Toolbar(data, view.width, !showToolbar);
    this.clickCell = {
      ri: 0,
      ci: 0
    };
    const hasPagination = Boolean(rpBar) && (typeof rpBar === 'boolean' && rpBar || typeof rpBar === 'object' && rpBar !== null && rpBar.show == 1);
    if (!hasPagination) {
      container.children(this.toolbar.el, this.el);
    } else {
      this.rpbar = new RpBar(data, view.width);
      if (previousPage == 1) this.rpbar.addBackPreviousButton();
      this.rpbar.change = (action, value) => {
        runSheetCommand.call(sheet, action, value);
      };
      container.children(this.toolbar.el, this.rpbar.el, this.el);
      applyPaginationBarConfig.call(this, rpBar);
      this.rpbar.setRealPageSize(data.settings.pageSize);
    }
    this.data = data;
    this.tableCellInput = true;
    this.data.deleteEvent = (direction, startIndex, endIndex) => {
      sheet.rowAndColDeleteHandler(direction, startIndex, endIndex);
    };
    this.tableEl = createElement('canvas', `${JM_SHEET_ID}-table`);
    console.log('data.rows.height', data.rows.height);
    console.log('data.cols.minWidth', data.rows.height);
    this.rowResizer = new Resizer(false, data.rows.minRowResizerHeight);
    this.colResizer = new Resizer(true, data.cols.minColResizerHeight);
    if (data.settings.readOnly == 1) {
      this.rowResizer.changeDisabled();
      this.colResizer.changeDisabled();
    }
    this.verticalScrollbar = new Scrollbar(true);
    this.horizontalScrollbar = new Scrollbar(false);
    this.editor = new Editor(formulas, () => sheet.getTableOffset(), data.rows.height, readOnly);
    this.findHighlight = new CellFindHighlightBoard(data);
    this.modalValidation = new ValidationCriteriaDialog();
    this.modalInput = new RepeatCountDialog();
    this.contextMenu = new ContextMenu(() => sheet.getTableOffset(), !showContextmenu);
    this.loopBlockMenu = new LoopBlockMenu(() => sheet.getTableOffset(), !showContextmenu);
    this.selector = new Selectors(data);
    this.overlayerCEl = createElement('div', `${JM_SHEET_ID}-overlayer-content`).children(this.editor.el, this.selector.el, this.findHighlight.el);
    this.overlayerEl = createElement('div', `${JM_SHEET_ID}-overlayer`).child(this.overlayerCEl);
    this.sortFilter = new SortFilter();
    this.el.children(this.tableEl, this.overlayerEl.el, this.rowResizer.el, this.colResizer.el, this.contextMenu.el, this.loopBlockMenu.el, this.modalValidation.el, this.modalInput.el, this.sortFilter.el);
    this.el.children(this.horizontalScrollbar.el, this.verticalScrollbar.el);
    this.table = new TableRenderer({
      toolbar: this.toolbar,
      rpbar: this.rpbar
    }, this.tableEl.el, data, this.layerList);
    const debouncedRefresh = debounce(() => refreshVerticalScrollbar(sheet), 360);
    this.tableEl.el.addEventListener('refreshScrollEvent', debouncedRefresh);
    this.table.cellRenderEvent = cell => {
      createCellLayer.call(sheet, cell);
    };
    bindSheetInteractionEvents(this);
    refreshSheetLayout.call(this);
    applyCellSelection.call(this, false, 0, 0);
    this.onAddChart = chart => {};
    this.onSelectChart = (chart, selected) => {};
    this.onClickChart = chart => {};
    this.onChartDelete = chart => {};
    this.addChart = (chart, options, extra) => {
      createChartAtSelection(sheet, chart, options, extra);
    };
    this.onUploadExcel = response => {};
    this.onExportExcelPage = () => {};
    this.onExportExcelAll = () => {};
    this.dbClickChart = () => {};
    this.selectedChartId = '';
    let background = this.data.settings.background;
    if (background) {
      background = Object.assign({}, background, {
        div: this.el,
        base: this.data.settings.domain
      });
    }
    this.background = new Background(background);
    this.table.setBackground(this.background);
    this.onSettingEvent = () => {};
    this.onValidate = () => {};
    this.onCellExpress = () => {};
    this.lineCellModal = new LineCellModal();
    this.lineCellModal.cellTextSetting = (text, lineStart) => {
      sheet.setLineCellProperty(text, lineStart);
    };
    this.getScreenInnerWidth = () => {};
    if (this.data.settings.readOnly) {
      this.UiView = new UiViewHost({
        data,
        sheet: this
      });
    } else {
      this.uiDesign = new UiDesignHost({
        data,
        sheet: this
      });
    }
  }
  /**
   * 按提交表单设置挂载只读填表视图或设计态填表设计器。
   * @param {Object} options - 表单配置，包含 submitForm 与可选 rows。
   * @returns {boolean} 完成初始化时为 true，否则为 false。
   */
  setFillForm(options) {
    const sheet = this;
    if (options.submitForm == 1) {
      if (this.data.settings.readOnly) {
        this.data.isSubmitForm = options.submitForm;
        this.fillFormView = new FillFormView({
          data: this.data,
          sheet: this
        });
      } else {
        this.data.isSubmitForm = options.submitForm;
        this.fillFormDesign = new FillFormDesign({
          data: this.data,
          sheet: this
        });
        if (!options.rows) {
          this.setFillFormLayout({
            initLoad: true
          });
          setTimeout(() => sheet.renderTable(), 0);
          return true;
        }
      }
    }
    return false;
  }
  /**
   * 按水平或垂直方向重排填表布局，并同步虚拟行高、列宽与渲染状态。
   * @param {Object} layoutOptions - 布局选项，包括 layout、isRender 与 initLoad。
   * @returns {void} 
   */
  setFillFormLayout(layoutOptions) {
    const layout = layoutOptions.layout === undefined ? 'horizontal' : layoutOptions.layout;
    const isRender = layoutOptions.isRender !== undefined && layoutOptions.isRender;
    const initLoad = layoutOptions.initLoad !== undefined && layoutOptions.initLoad;
    const data = this.data;
    data.fillFormInfo.layout.direction = layout;
    const rowsData = data.rows.getData();
    if (rowsData.len) {
      for (let index = 0; index < rowsData.len; index++) {
        const vertical = layout === 'vertical';
        const height = vertical ? index > 0 && index % 2 === 0 ? data.fillFormInfo.layout.height : data.settings.row.height : data.fillFormInfo.layout.height;
        if (rowsData[index]) rowsData[index].height = height;else rowsData[index] = {
          cells: {},
          height
        };
      }
      data.rows.setData(rowsData);
    }
    const colsData = data.cols.getData();
    if (colsData.len) {
      for (let index = 0; index < colsData.len; index++) {
        const horizontal = layout === 'horizontal';
        const width = horizontal ? index > 0 && index % 2 === 0 ? data.fillFormInfo.layout.width : data.settings.col.width : data.fillFormInfo.layout.width;
        colsData[index] = {
          width
        };
      }
      data.cols.setData(colsData);
    }
    if (isRender) this.renderTable();
    if (!initLoad && this.fillFormDesign) this.fillFormDesign.setPageJson(data.rows.getData());
    this.toolbar.reset();
  }
  /**
   * 绑定工作表背景控制器，注入宿主域与画布容器并触发初始渲染。
   * @param {Object} background - 背景配置；合并到背景控制器当前选项。
   * @returns {void} 
   */
  setBackground(background) {
    const backgroundOptions = Object.assign({
      div: this.el,
      base: this.data.settings.domain
    }, background);
    this.background.init(backgroundOptions);
    this.table.render();
  }
  /**
   * 以新的图层集合重建工作表叠加层索引，并同步图表、条码与二维码列表。
   * @param {Array<Object>} layerList - 图层描述或图层实例集合。
   * @returns {void} 
   */
  updateLayerList(layerList) {
    this.layerList = layerList;
  }
  /**
   * 规范化并装载报表数据，重建虚拟表、尺寸、选区、图层和各功能视图。
   * @param {Object} sheetData - 报表原始数据。
   * @param {boolean} keepLayout - 可选；为真时保留既有布局。
   * @returns {Sheet} 当前实例。
   */
  loadData(sheetData, keepLayout) {
    const sheet = this;
    const preserveLayout = arguments.length > 1 && arguments[1] !== undefined && arguments[1];
    if (this.data.settings.readOnly && isSafari() && sheetData.printConfig) {
      const printConfig = sheetData.printConfig;
      if (printConfig.layout === 'landscape') {
        printConfig.width -= 0.06 * printConfig.width;
      } else {
        printConfig.height -= 0.015 * printConfig.height;
      }
    }
    const selector = this.selector;
    if (!this.setFillForm(sheetData)) {
      this.clearLayer();
      normalizeSheetData(sheetData, this.data, this.layerList);
      updateSheetGridDimensions.call(this, sheetData);
      this.data.setData(sheetData);
      if (sheetData.imgList) sheetData.imgList.map(layerDefinition => loadImageLayer(sheet, layerDefinition));
      if (sheetData.chartList) sheetData.chartList.map(layerDefinition => loadChartLayer(sheet, layerDefinition));
      if (sheetData.barcodeList) sheetData.barcodeList.map(layerDefinition => loadBarcodeLayer(sheet, layerDefinition));
      if (sheetData.qrcodeList) sheetData.qrcodeList.map(layerDefinition => loadQRCodeLayer(sheet, layerDefinition));
      if (!preserveLayout) {
        this.handleLayerCellRange(sheetData);
        this.setBackground(sheetData.background);
      }
      this.handleReportWidth(sheetData);
      updatePrintPaper(this);
      refreshSheetLayout.call(this, preserveLayout);
      if (this.fillFormView) this.fillFormView.setPageJson(sheetData.rows);
      if (this.fillFormDesign) this.fillFormDesign.setPageJson(sheetData.rows);
      if (this.vmTextEditor) this.vmTextEditor.handleHitTarget(selector.indexes[0], selector.indexes[1]);
      const viewButton = document.querySelector('#toolbarViewBtn');
      if (viewButton) viewButton.setAttribute('href', window.xs.data.settings.viewUrl);
      if (this.UiView) this.UiView.setPageJson(sheetData.rows);
      return this;
    }
  }
  /**
   * 根据报表配置更新工作表视口与列的可用宽度。
   * @param {Object} reportData - 报表数据或含宽度设置的配置。
   * @returns {void} 
   */
  handleReportWidth(reportData) {
    console.log('data.printElWidth', reportData.printElWidth);
    console.log('this.data.settings.view.width()', this.data.settings.view.width());
    this.el.css('width', Number(reportData.printElWidth) + 100 + 'px');
    this.data.printElWidth = reportData.printElWidth;
  }
  /**
   * 解析图层与虚拟单元格的覆盖范围，并补齐对应的行列数据。
   * @param {Object} sheetData - 已规范化的工作表数据。
   * @returns {void} 
   */
  handleLayerCellRange(sheetData) {
    if (this.data.settings.readOnly) {
      if (this.layerList && this.layerList.length > 0) {
        const rows = sheetData.rows;
        const virtualMap = this.getVirtualMap(rows);
        for (const layer of this.layerList) {
          layer.setVirtualCellRange(virtualMap[layer.getLayerId()]);
        }
      }
    } else {
      this.deleteVirtualCell(sheetData.rows);
    }
  }
  /**
   * 为给定的行集合建立索引映射，供虚拟滚动和单元格定位使用。
   * @param {Object} rowCollection - 行集合，含 len 与按索引存放的行数据。
   * @returns {Object} 行索引映射。
   */
  getVirtualMap(rowCollection) {
    const options = {};
    Object.keys(rowCollection).forEach(rowKey => {
      if (!rowCollection[rowKey]) return;
      const cells = rowCollection[rowKey].cells;
      if (!cells) return;
      Object.keys(cells).forEach(colKey => {
        const cell = cells[colKey];
        if (!cell) return;
        const virtual = cell.virtual;
        if (!virtual) return;
        if (!options[virtual]) options[virtual] = [];
        options[virtual].push([Number(rowKey), Number(colKey)]);
      });
    });
    return options;
  }
  /**
   * 移除没有被数据引用的虚拟单元格并补齐空位。
   * @param {Object} rows - 行集合。
   * @returns {void} 
   */
  deleteVirtualCell(rows) {
    const data = this.data;
    Object.keys(rows).forEach(rowKey => {
      if (!rows[rowKey]) return;
      const cells = rows[rowKey].cells;
      if (!cells) return;
      Object.keys(cells).forEach(colKey => {
        const cell = cells[colKey];
        if (cell && (!cell.virtual || cell.merge || cell.style || cell.style == 0)) {
          data.removeCell(rowKey, colKey);
        }
      });
    });
  }
  /**
   * 从工作表、渲染器和数据源中移除指定图层的残留引用。
   * @param {Object} selectedLayer - 待移除的图层实例。
   * @returns {void} 
   */
  removeExistLayer(selectedLayer) {
    if (this.layerList && this.layerList.length > 0) {
      for (let index = 0; index < this.layerList.length; index++) {
        if (this.layerList[index].id == selectedLayer) {
          const element = window.document.getElementById(selectedLayer);
          element.parentNode.removeChild(element);
          this.layerList.splice(index, 1);
        }
      }
    }
  }
  /**
   * 启用或关闭冻结线渲染，并调整冻结区域颜色与单元格标记。
   * @param {boolean} enabled - 是否启用冻结线。
   * @param {string} value - 冻结线颜色，默认 rgb(185, 185, 185)。
   * @returns {Sheet} 当前实例。
   */
  freeze(enabled, value = 'rgb(185, 185, 185)') {
    const data = this.data;
    if (enabled) {
      const selector = data.selector;
      data.freezeLineColor = value;
      data.setFreeze(selector.ri, selector.ci);
    } else data.setFreeze(0, 0);
    refreshSheetLayout.call(this);
    return this;
  }
  /**
   * 调用宿主消息接口提示用户，并兼容宿主未提供消息能力的情况。
   * @param {string} message - 提示文本。
   * @returns {void} 
   */
  custTip(message) {
    this.tip_obj = new Toast(message);
    this.tip_obj.show(2e3);
  }
  /**
   * 撤销最近一次数据变更并同步界面。
   * @returns {void} 
   */
  undo() {
    this.data.undo();
    refreshSheetLayout.call(this);
  }
  /**
   * 重做最近一次被撤销的数据变更并同步界面。
   * @returns {void} 
   */
  redo() {
    this.data.redo();
    refreshSheetLayout.call(this);
  }
  /**
   * 重新载入当前数据并刷新画布、滚动条与选择器。
   * @returns {Sheet} 当前实例。
   */
  reload() {
    {
      refreshSheetLayout.call(this);
      return this;
    }
  }
  /**
   * 合并当前数据视图并刷新单元格渲染与排序过滤区域。
   * @returns {void} 
   */
  renderTable() {
    refreshSheetLayout.call(this);
  }
  /**
   * 读取数据视图当前的宽度与高度。
   * @returns {Object} 包含 width 与 height 的矩形尺寸。
   */
  getRect() {
    const data = this.data;
    return {
      width: data.viewWidth(),
      height: data.viewHeight()
    };
  }
  /**
   * 计算画布相对宿主的偏移及扣除行列头后的可用宽高。
   * @returns {Object} 包含 width、height、left 与 top 的偏移信息。
   */
  getTableOffset() {
    const data = this.data;
    const rows = data.rows;
    const cols = data.cols;
    const rect = this.getRect();
    const width = rect.width;
    const height = rect.height;
    return {
      width: width - cols.indexWidth,
      height: height - (this.data.settings.readOnly ? 0 : rows.height),
      left: cols.indexWidth,
      top: this.data.settings.readOnly ? 0 : rows.height
    };
  }
  /**
   * 重新渲染当前选中的图表图层。
   * @param {string} chartId - 图表图层标识。
   * @returns {void} 
   */
  refreshSelectedChart(chartId) {
    for (const layer of this.layerList) {
      if (layer.selected === true && layer.type === 'chart') {
        layer.refresh(chartId).catch(error => this.custTip(error));
      }
    }
  }
  /**
   * 按旧接口拼写更新指定图表的选中项数据并刷新该图表。
   * @param {string} chartId - 图表图层标识。
   * @param {Object} changes - 待合并到图表的属性。
   * @returns {void} 
   */
  updateSeletedChart(chartId, changes) {
    for (const layer of this.layerList) {
      if (layer.selected === true && layer.type === 'chart') {
        layer.update(chartId, changes).catch(error => this.custTip(error));
      }
    }
  }
  /**
   * 更新指定图表的配置数据并触发图表刷新。
   * @param {string} chartId - 图表图层标识。
   * @param {Object} changes - 待合并的配置属性。
   * @returns {void} 
   */
  updateChartById(chartId, changes) {
    const sheet = this;
    if (!chartId) chartId = this.selectedChartId;
    let found = false;
    for (const layer of this.layerList) {
      if (layer.id !== chartId) continue;
      found = true;
      layer.update(changes).then(() => {
        if (layer.type === 'chart') {
          layer.addClickEvent(chart => {
            sheet.onClickChart(chart);
          });
        }
      }).catch(error => sheet.custTip(error));
    }
    if (found === false) {
      const cellLayer = this.table.getCellLayerById(chartId);
      if (cellLayer) {
        const designRow = cellLayer.designRow;
        const designCol = cellLayer.designCol;
        const rect = this.data.cellRect(designRow, designCol);
        const width = rect.width;
        const height = rect.height;
        const value = width > height ? parseInt(height, 10) : parseInt(width, 10);
        if (changes.width && parseInt(changes.width, 10) > value) {
          changes.width = value;
          this.custTip('宽度设置超出单元格,当前最大值:' + value);
        }
        if (changes.height && parseInt(changes.height, 10) > value) {
          changes.height = value;
          this.custTip('高度设置超出单元格,当前最大值:' + value);
        }
        cellLayer.update(changes).then(() => {
          this.data.addCellLayerConfig(designRow, designCol, changes);
          sheet.cellText(designRow, designCol, changes.text || '');
        }).catch(error => sheet.custTip(error));
      }
    }
  }
  /**
   * 更新指定图表的背景设置并通知对应图层重绘。
   * @param {string} chartId - 图表图层标识。
   * @param {Object} background - 背景选项。
   * @returns {void} 
   */
  updateChartBackground(chartId, background) {
    if (!chartId) chartId = this.selectedChartId;
    for (const layer of this.layerList) {
      if (layer.id === chartId) layer.updateBackground(background);
    }
  }
  /**
   * 替换或刷新指定图表的数据集并重新渲染。
   * @param {string} chartId - 图表图层标识。
   * @param {Object|Array} data - 新图表数据。
   * @returns {void} 
   */
  refreshChartData(chartId, data) {
    if (!chartId) chartId = this.selectedChartId;
    for (const layer of this.layerList) {
      if (layer.id === chartId) layer.reloadData(data);
    }
  }
  /**
   * 同步指定图层的位置偏移并更新画布。
   * @param {string} chartId - 图层标识。
   * @param {Object} offset - 新的位置偏移。
   * @returns {void} 
   */
  updateLayerOffset(chartId, offset) {
    if (!chartId) chartId = this.selectedChartId;
    for (const layer of this.layerList) {
      if (layer.id === chartId) layer.updateOffset.apply(layer, [...offset]);
    }
  }
  /**
   * 合并指定图表的扩展配置并更新图层。
   * @param {string} chartId - 图表图层标识。
   * @param {Object} extData - 扩展配置。
   * @returns {void} 
   */
  updateChartExtData(chartId, extData) {
    for (const layer of this.layerList) {
      if (layer.id === chartId) layer.setChartExtData(extData);
    }
  }
  /**
   * 创建多页打印管理器并取得当前报表的单页画布。
   * @param {Object} options - 打印管理器选项。
   * @returns {Promise<Object>} 打印画布任务结果。
   */
  getPrintCanvas(options) {
    return new printManager(this.rpbar, this.data, 'multi', true).setExistWin(options).getSingleCanvasForMultiPage();
  }
  /**
   * 异步收集所有图表与图片图层的 Base64 图像数据。
   * @returns {Promise<Array<Object>>} 图层图像列表。
   */
  getLayerBase64() {
    const items = [];
    for (const layer of this.layerList) items.push(layer.getBase64(this.data.settings.downLoadImage));
    return Promise.all(items);
  }
  /**
   * 处理删除行或列后对图层、冻结区域、打印区域与选区范围的修正。
   * @param {string} direction - 删除方向，row 或 column。
   * @param {number} startIndex - 起始索引。
   * @param {number} endIndex - 结束索引。
   * @returns {void} 
   */
  rowAndColDeleteHandler(direction, startIndex, endIndex) {
    const layerList = this.layerList;
    if (layerList && layerList.length > 0) {
      for (const layer of layerList) {
        let columnIndex = Number(layer.col);
        let rowIndex = Number(layer.row);
        if (direction === 'row') {
          if (startIndex < rowIndex) {
            if (endIndex > rowIndex - 1) endIndex = rowIndex - 1;
            rowIndex -= endIndex - startIndex + 1;
            layer.initRCPosition(rowIndex, columnIndex);
          }
        } else if (direction === 'column') {
          if (startIndex < columnIndex) {
            if (endIndex > columnIndex - 1) endIndex = columnIndex - 1;
            columnIndex -= endIndex - startIndex + 1;
            layer.initRCPosition(rowIndex, columnIndex);
          }
        }
      }
    }
  }
  /**
   * 在选区附近创建条码图层，并加入图层列表与交互注册。
   * @returns {void} 
   */
  addBarcode() {
    const cellRect = this.selector.cellRect;
    const layer = new BarcodeLayer({
      top: cellRect.top,
      left: cellRect.left
    }).initRCPosition(cellRect.ri, cellRect.ci);
    layer.focusLayer();
    registerLayer(this, layer, false);
    selectLayerById(this, layer.id);
    layer.resetLayerSize();
  }
  /**
   * 在选区附近创建二维码图层，并加入图层列表与交互注册。
   * @returns {void} 
   */
  addQrcode() {
    const cellRect = this.selector.cellRect;
    const layer = new QRCodeLayer({
      top: cellRect.top,
      left: cellRect.left
    }).initRCPosition(cellRect.ri, cellRect.ci);
    layer.focusLayer();
    registerLayer(this, layer, false);
    selectLayerById(this, layer.id);
    layer.resetLayerSize();
  }
  /**
   * 打开单元格表达式设置并写入选区的公式内容。
   * @returns {void} 
   */
  cellExpressHandler() {
    const selector = this.data.selector;
    const cell = this.data.getCell(selector.ri, selector.ci);
    let expressionText = '';
    if (cell) expressionText = cell.text;
    this.onCellExpress(expressionText);
  }
  /**
   * 打开单元格线型设置并应用选择的线型属性。
   * @returns {void} 
   */
  cellLineHandler() {
    let text = '';
    let lineStart = '';
    const selector = this.data.selector;
    const cell = this.data.getCell(selector.ri, selector.ci);
    if (cell) {
      text = cell.text;
      lineStart = cell.lineStart;
    }
    this.lineCellModal.openModal(text, lineStart);
  }
  /**
   * 把表达式设置结果应用到当前选择范围。
   * @param {Object|string} value - 表达式配置或显示内容。
   * @returns {void} 
   */
  setSelectCellExpress(value) {
    const selector = this.data.selector;
    this.data.setCellText(selector.ri, selector.ci, value);
    this.table.render();
  }
  /**
   * 从线型文本起始位置解析并设置目标单元格的线条属性。
   * @param {string} text - 线型描述。
   * @param {number} lineStart - 线型标记起始偏移。
   * @returns {void} 
   */
  setLineCellProperty(text, lineStart) {
    const selector = this.data.selector;
    const row = selector.ri;
    const col = selector.ci;
    const cell = this.data.getCell(row, col);
    const hasFormattingStyle = style => {
      const formattingKeys = ['align', 'strike', 'textwrap', 'underline', 'valign'];
      let matched = false;
      if (style) {
        const keys = Object.keys(style);
        for (let index = 0; index < keys.length; index++) {
          if (formattingKeys.indexOf(keys[index]) >= 0) {
            matched = true;
            break;
          }
        }
      }
      return matched;
    };
    if ((cell.style || cell.style == 0) && hasFormattingStyle(this.data.styles[cell.style]) === true) {
      delete cell.style;
    }
    if (!text || text.length == 0) lineStart = '';
    cell.text = text;
    cell.lineStart = lineStart;
    this.data.setCustomCell(row, col, cell);
    this.table.render();
  }
  /**
   * 读取或设置指定单元格的文本，并在写入后同步编辑器和视图。
   * @param {number} row - 行索引。
   * @param {number} col - 列索引。
   * @param {string} text - 可选；提供时写入文本。
   * @returns {string|undefined} 读取时返回单元格文本。
   */
  cellText(row, col, text) {
    if (!text) {
      if (/[A-Z]+/.test(col)) {
        col = indexAt(col);
      } else if (/[a-z]+/.test(col)) {
        col = indexAt(col.toUpperCase());
      }
      const cell = this.data.getCellOrMergeCell(row, col);
      return cell && cell.text;
    }
    this.data.setCellText(row, col, text);
    this.table.render();
    if (this.vmTextEditor) this.vmTextEditor.reloadValue();
    if (this.fillFormDesign) this.fillFormDesign.updateDefaultVal({
      ri: row,
      ci: col,
      text
    });
  }
  /**
   * 把属性批量写入选择范围并合并需要更新的渲染标记。
   * @param {Object} options - 以属性名索引的待写入配置。
   * @returns {void} 
   */
  setSelectorProp(options) {
    const prop = options.prop === undefined ? {} : options.prop;
    const data = this.data;
    const selectedArea = data.getSelectArea() || {
      sri: 0,
      eri: 0,
      sci: 0,
      eci: 0
    };
    const rows = [];
    for (let row = selectedArea.sri; row <= selectedArea.eri; row++) rows.push(row);
    const cols = [];
    for (let col = selectedArea.sci; col <= selectedArea.eci; col++) cols.push(col);
    const pairs = [];
    rows.forEach(row => {
      cols.forEach(col => pairs.push([row, col]));
    });
    const firstKey = Object.keys(prop)[0];
    if (firstKey && firstKey === 'decimalPlaces') {
      pairs.forEach(([row, col], index) => {
        this.cellProp(row, col, prop, index == pairs.length - 1);
      });
    }
  }
  /**
   * 读取或设置单元格属性；设置时更新数据模型并按需重绘。
   * @param {number} row - 行索引。
   * @param {number} col - 列索引。
   * @param {Object|string} property - 属性集合或待读取属性名。
   * @returns {*} 读取时返回属性值。
   */
  cellProp(row, col, property) {
    const sheet = this;
    const shouldRender = !(arguments.length > 3 && arguments[3] !== undefined) || arguments[3];
    if (property) {
      let cell = this.data.getCell(row, col);
      if (!cell) cell = {
        text: ''
      };
      if (typeof property === 'string') return cell[property];
      Object.keys(property).forEach(key => {
        if (key === 'display') {
          this.clearLastCellDisplay(row, col);
          cell.rendered = '';
          cell.config = '';
          if (['qrcode', 'img', 'barcode'].includes(property[key])) {
            cell.display = property[key];
            activateSelectedLayer.call(sheet);
          }
        }
        if (key === 'decimalPlaces') {
          const decimalText = property[key] + '';
          if (decimalText.length == 0) {
            this.data.setSelectedCellAttr('format', 'number', format => {
              return !['number', 'usd', 'rmb', 'eur', 'percent'].includes(format);
            });
          }
        }
        cell[key] = property[key];
      });
      if (property.text == '' && cell.display && cell.rendered) {
        const renderedElement = document.getElementById(cell.rendered);
        if (renderedElement) renderedElement.remove();
        const layerIndex = this.cellLayerList.findIndex(layer => layer.rendered === cell.rendered);
        if (layerIndex > -1) this.cellLayerList.splice(layerIndex, 1);
        delete cell.rendered;
        delete cell.display;
        delete cell.config;
      }
      this.data.setCustomCell(row, col, cell);
      if (shouldRender) this.table.render();
    }
    return '';
  }
  /**
   * 清除指定单元格的格式并刷新表格。
   * @param {number} row - 行索引。
   * @param {number} col - 列索引。
   * @returns {void} 
   */
  clearCellFormat(row, col) {
    const cell = this.data.getCell(row, col);
    if (cell && cell.display) {
      this.clearLastCellDisplay(row, col);
      cell.rendered = '';
      cell.display = 'normal';
    }
  }
  /**
   * 移除最近一次单元格显示内容对应的图层与渲染绑定。
   * @param {number} row - 行索引。
   * @param {number} col - 列索引。
   * @returns {void} 
   */
  clearLastCellDisplay(row, col) {
    for (const cellLayer of this.table.cellLayerList) {
      if (cellLayer.row == row && cellLayer.col == col) cellLayer.deleteCellLayer();
    }
  }
  /**
   * 按打印配置导出当前报表为 PDF。
   * @param {Object} options - 导出选项。
   * @returns {void} 
   */
  exportPdf(options) {
    this.addPageParam(options);
    this.data.saveAsPdf(this.rpbar, this.layerList, this.data.settings.pdfName, options);
  }
  /**
   * 为报表分页请求补充当前页码等打印参数。
   * @param {Object} options - 请求参数集合。
   * @returns {void} 
   */
  addPageParam(options) {
    const pageInfo = this.getPageInfo();
    const pageNo = pageInfo.pageNo;
    const pageSize = pageInfo.pageSize;
    options.currentPageNo = pageNo;
    options.currentPageSize = pageSize;
  }
  /**
   * 按指定模式把查询结果交给打印流程。
   * @param {Object} options - 打印参数。
   * @param {string} mode - 模式，包括 table、export_img 或默认多页打印。
   * @returns {void} 
   */
  printByQuery(options, mode) {
    this.addPageParam(options);
    if (mode === 'table') this.data.printPageTable('', this.layerList, options);else if (mode === 'export_img') this.data.exportAllAsImage('', this.layerList, options);else this.data.printPageAll(this.rpbar, this.layerList, options);
  }
  /**
   * 把编辑器当前状态同步到选区对应的单元格。
   * @param {Object} property - 编辑器属性变更。
   * @returns {void} 
   */
  updateEditor(property) {
    this.editor.updateProp(property);
  }
  /**
   * 清除当前表格中保存的叠加图层并移除对应渲染元素。
   * @returns {void} 
   */
  clearLayer() {
    for (const cellLayer of this.table.cellLayerList) {
      const layerId = cellLayer.getLayerId();
      const layerElement = document.getElementById(layerId);
      if (layerElement) layerElement.parentNode.removeChild(layerElement);
    }
  }
  /**
   * 收集当前报表设计数据并调用宿主的保存流程。
   * @returns {void} 
   */
  saveReportData() {
    const data = this.data;
    collectSheetExportData.call(this).then(function (result) {
      data.saveJsonData(result);
    });
  }
  /**
   * 收集图片、图表、条码、二维码和背景后生成保存结构。
   * @returns {Promise<Object>} 报表保存数据。
   */
  getReportSaveData() {
    const data = this.data;
    return collectSheetExportData.call(this).then(function (result) {
      return data.getReportSaveData(result);
    });
  }
  /**
   * 提取当前图表的配置信息，供保存或刷新使用。
   * @returns {Array<Object>} 图表信息集合。
   */
  getAllChartInfo() {
    const items = [];
    for (const layer of this.layerList) {
      if (layer.type === 'chart' && layer.exist === true) {
        const chartOptions = layer.getChartOptions();
        const options = {
          id: chartOptions.id,
          name: chartOptions.options.title.text
        };
        if (chartOptions.extData) {
          options.x = chartOptions.extData.axisX;
          options.y = chartOptions.extData.axisY;
          options.z = chartOptions.extData.series;
          options.db = chartOptions.extData.dbCode;
        }
        items.push(options);
      }
    }
    console.log('options', items);
    return items;
  }
  /**
   * 读取当前分页页码与每页条数。
   * @returns {Object} 包含 pageNo 与 pageSize。
   */
  getPageInfo() {
    return {
      pageNo: this.rpbar.getPageNo(),
      pageSize: this.data.getCurrentPageSize()
    };
  }
  /**
   * 批量更新指定范围的行高、列宽并同步合并单元格和图层大小。
   * @param {Object} rect - 含 ri、ci、width、height 的尺寸描述。
   * @returns {void} 
   */
  updateCellSize(rect) {
    const ri = rect.ri;
    const ci = rect.ci;
    const width = rect.width;
    const height = rect.height;
    const data = this.data;
    const table = this.table;
    const selector = this.selector;
    if (width) {
      data.cols.setWidth(ci, width);
      resizeCellLayersForColumn.call(this, ci);
    }
    if (height) {
      data.rows.setHeight(ri, height);
      resizeCellLayersForRow.call(this, ri);
      syncMergedRowHeights.call(this, ri);
    }
    selector.reset();
    table.render();
    this.fillFormDesign?.setPageJson(this.data.rows.getData());
  }
  /**
   * 按统一尺寸批量调整多行多列并刷新视图。
   * @param {Object} size - 批量尺寸选项。
   * @returns {void} 
   */
  batchUpdateCellSize(size) {
    const sheet = this;
    const width = size.width;
    const height = size.height;
    const data = this.data;
    const selector = this.selector;
    const selectArea = data.getSelectArea();
    if (selectArea === false) {
      this.custTip('请先选择需要设置的区域');
    } else {
      if (width) {
        for (let col = selectArea.sci; col <= selectArea.eci; col++) {
          data.cols.setWidth(col, width);
          resizeCellLayersForColumn.call(sheet, col);
        }
      }
      if (height) {
        for (let row = selectArea.sri; row <= selectArea.eri; row++) {
          data.rows.setHeight(row, height);
          resizeCellLayersForRow.call(sheet, row);
          syncMergedRowHeights.call(sheet, row);
        }
      }
    }
    selector.reset();
    this.renderTable();
  }
  /**
   * 在工作表数据中查找并可选替换匹配文本，返回异步结果。
   * @param {Object} options - 含 findContent、replaceTo、isMatchCase、isExactMatch 与 type 的查找选项。
   * @returns {Promise<Object>} 匹配数量与结果状态。
   */
  findReplace(options) {
    const findContent = options.findContent === undefined ? '' : options.findContent;
    const replaceTo = options.replaceTo === undefined ? '' : options.replaceTo;
    const isMatchCase = options.isMatchCase !== undefined && options.isMatchCase;
    const isExactMatch = options.isExactMatch !== undefined && options.isExactMatch;
    const type = options.type === undefined ? 0 : options.type;
    const data = this.data;
    const findHighlight = this.findHighlight;
    const rows = data.rows;
    const findInfo = data.findInfo;
    const nextMatchIndex = () => {
      const selector = data.selector;
      if (findInfo.matchArr.length && selector?.ci != null && selector?.ri != null) {
        if (findInfo.selector) {
          if (findInfo.selector.timestamp == selector.timestamp) return null;
          findInfo.selector = {
            ri: selector.ri,
            ci: selector.ci,
            timestamp: selector.timestamp
          };
        } else {
          findInfo.selector = {
            ri: selector.ri,
            ci: selector.ci,
            timestamp: selector.timestamp
          };
        }
        const foundIndex = findInfo.matchArr.findIndex(matchEntry => {
          return matchEntry.rIndex >= selector.ri && matchEntry.cIndex >= selector.ci;
        });
        return foundIndex !== -1 ? foundIndex : null;
      }
      return undefined;
    };
    const jumpToMatch = resolve => {
      const sheet = this;
      if (!findInfo.matchArr.length) {
        resolve({
          type,
          matchNum: findInfo.matchArr.length,
          matchIndex: findInfo.index
        });
        return;
      }
      if (findInfo.index < findInfo.matchArr.length - 1) findInfo.index++;else findInfo.index = 0;
      const match = findInfo.matchArr[findInfo.index];
      const rowIndex = match.rIndex;
      const colIndex = match.cIndex;
      const scroll = data.scroll;
      const scrollX = scroll.x;
      const scrollY = scroll.y;
      const rect = data.cellRect(rowIndex, colIndex);
      const left = rect.left;
      const top = rect.top;
      const width = rect.width;
      const height = rect.height;
      const right = left + width;
      const bottom = top + height;
      const tableOffset = sheet.getTableOffset();
      let delay = 0;
      if (left >= scrollX && top >= scrollY && right <= scrollX + tableOffset.width && bottom <= scrollY + tableOffset.height) {
        delay = 0;
      } else {
        sheet.verticalScrollbar.move({
          top: top - height
        });
        sheet.horizontalScrollbar.move({
          left: left - width
        });
        delay = 100;
      }
      setTimeout(() => {
        const currentScroll = data.scroll;
        const currentX = currentScroll.x;
        const currentY = currentScroll.y;
        let leftOffset = left - currentX;
        let topOffset = top - currentY;
        let highlightWidth = width;
        const highlightHeight = height;
        if (leftOffset == 0) {
          leftOffset += 1;
          highlightWidth -= 1;
        }
        if (topOffset == 0) {
          topOffset += 1;
          highlightWidth -= 1;
        }
        findHighlight.show({
          left: `${leftOffset}px`,
          top: `${topOffset}px`,
          width: `${highlightWidth}px`,
          height: `${highlightHeight}px`
        });
        findHighlight.updateLocationRize({
          left: `${leftOffset}`,
          top: `${topOffset}`,
          width: `${highlightWidth}`,
          height: `${highlightHeight}`
        });
        resolve({
          type,
          matchNum: findInfo.matchArr.length,
          matchIndex: findInfo.index
        });
      }, delay);
    };
    const collectMatches = callbacks => {
      const onMatched = callbacks.matched;
      const rowData = rows.getData();
      Object.entries(rowData).forEach(([rowKey, row]) => {
        if (!isPlainObject(row)) return;
        const cells = row.cells;
        const cellEntries = cells == null ? [] : Object.entries(cells);
        cellEntries.forEach(([colKey, rawCell]) => {
          const cell = rawCell === undefined ? {} : rawCell;
          const text = cell.text;
          const display = cell.display === undefined ? 'normal' : cell.display;
          const aggregate = cell.aggregate;
          const direction = cell.direction;
          if (isExactMatch && text != null) {
            if (['normal', 'number', 'text'].includes(display) && !aggregate && !direction) {
              if (isMatchCase) {
                let candidate = text;
                if (typeof text === 'string') candidate = text.trim();
                if (candidate == findContent.trim()) {
                  onMatched({
                    cell,
                    row,
                    rIndex: rowKey,
                    cIndex: colKey,
                    flag: 0
                  });
                }
              } else {
                let candidate = text;
                if (typeof text === 'string') candidate = text.toUpperCase().trim();
                if (candidate.toUpperCase().trim() == findContent.toUpperCase().trim()) {
                  onMatched({
                    cell,
                    row,
                    rIndex: rowKey,
                    cIndex: colKey,
                    flag: 0
                  });
                }
              }
            }
          } else if (text != null && ['normal', 'number', 'text'].includes(display) && !aggregate && !direction) {
            const escapedPattern = findContent.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            const regex = new RegExp(escapedPattern, `g${isMatchCase ? '' : 'i'}`);
            if (regex.test(cell.text)) {
              onMatched({
                cell,
                row,
                rIndex: rowKey,
                cIndex: colKey,
                reg: regex,
                flag: 1
              });
            }
          }
        });
      });
    };
    return new Promise(resolve => {
      findHighlight.hide();
      if (findContent) {
        if (type) {
          let replaced = false;
          data.changeData(() => {
            collectMatches({
              matched: match => {
                const cell = match.cell;
                const regex = match.reg;
                const usesRegex = match.flag;
                if (usesRegex) cell.text = cell.text.replace(regex, replaceTo.trim());else cell.text = replaceTo.trim();
                replaced = true;
              }
            });
          });
          if (replaced) this.renderTable();else data.history.undoItems.pop();
          findHighlight.hide();
          resolve({
            type,
            findContent,
            isReplace: replaced
          });
        } else if (findInfo.matchArr.length && findInfo.text === findContent && findInfo.isMatchCase == isMatchCase && findInfo.isExactMatch == isExactMatch) {
          if (replaceTo && findInfo.index >= 0) {
            const replacementIndex = nextMatchIndex();
            findInfo.index = replacementIndex ?? findInfo.index;
            const match = findInfo.matchArr[findInfo.index];
            if (match) {
              data.changeData(() => {
                const cell = match.cell;
                if (match.flag) cell.text = cell.text.replace(match.reg, replaceTo.trim());else cell.text = replaceTo.trim();
                findInfo.matchArr.splice(findInfo.index, 1);
                findInfo.index--;
              });
              this.renderTable();
              if (findInfo.matchArr.length) jumpToMatch(resolve);else {
                findHighlight.hide();
                resolve({
                  type,
                  matchNum: findInfo.matchArr.length,
                  matchIndex: findInfo.index
                });
              }
              return;
            }
          }
          if (!replaceTo || findInfo.index < 0) {
            const matchedIndex = nextMatchIndex();
            findInfo.index = matchedIndex ? matchedIndex - 1 : findInfo.index;
            jumpToMatch(resolve);
          }
        } else {
          findInfo.text = findContent;
          findInfo.isMatchCase = isMatchCase;
          findInfo.isExactMatch = isExactMatch;
          findInfo.matchArr = [];
          findInfo.index = -1;
          findInfo.selector = null;
          collectMatches({
            matched: match => {
              findInfo.matchArr.push({
                rIndex: match.rIndex,
                cIndex: match.cIndex,
                cell: match.cell,
                reg: match.reg,
                flag: match.flag
              });
            }
          });
          const matchedIndex = nextMatchIndex();
          findInfo.index = matchedIndex ? matchedIndex - 1 : -1;
          jumpToMatch(resolve);
        }
      } else {
        resolve({
          type,
          findContent
        });
      }
    });
  }
  /**
   * 清理查找高亮和匹配记录，并复位查找状态。
   * @param {Object} options - 可选清理选项。
   * @returns {void} 
   */
  clearFindReplace(options) {
    const clearMode = options.clear === undefined ? 'all' : options.clear;
    if (clearMode == 'all') this.findHighlight.hide();
    if (clearMode == 'all' || clearMode == 'info') {
      this.data.findInfo = {
        text: '',
        index: -1,
        matchArr: []
      };
    }
  }
  /**
   * 启用半透明后台套打图层，并按给定图片地址绑定背景。
   * @param {Object} options - 可选；含 url。
   * @returns {void} 
   */
  setBackend(options = {
    url: undefined
  }) {
    const url = options.url;
    if (url) {
      this.cancleBackend();
      setTimeout(() => {
        mountImageFromSelection(this, {
          src: url
        }).layerMenu.itemClick('backend');
      }, 0);
    }
  }
  /**
   * 取消后台套打图层并恢复普通显示状态；保留旧接口拼写。
   * @returns {void} 
   */
  cancleBackend() {
    const layerList = this.layerList;
    if (layerList?.length && !this.insideLayerItem) {
      const foundLayer = layerList.find(layer => layer.isBackend === true);
      if (foundLayer) {
        this.insideLayerItem = foundLayer;
        if (foundLayer.isBackendImg) this.insideLayerImg = foundLayer;
      }
    }
    if (this.insideLayerItem) {
      this.insideLayerItem.cancelBackend();
      setBackendPrintMode(this, false);
      const layerId = this.insideLayerItem.id;
      const layerEl = this.insideLayerItem.el;
      const layerIndex = this.layerList.findIndex(layer => layer.id === layerId);
      if (layerIndex > -1) this.layerList.splice(layerIndex, 1);
      this.insideLayerItem = null;
      layerEl.el.remove();
    }
    if (this.insideLayerImg) {
      this.insideLayerImg.cancelBackendImg();
    }
  }
  /**
   * 将当前表格渲染结果导出为图片，并按宿主配置执行水印绘制与文件保存。
   *
   * 表格渲染完成后先合并图层并绘制到画布；启用保存选择器时异步写入用户选择的文件，
   * 用户取消保存或浏览器不支持时保留原下载回退。兼容原实现先完成 Promise 再异步写文件的时序。
   * @param {string} type 图片 MIME 类型，缺省为 image/png。
   * @returns {Promise<void>} 渲染和图层绘制完成并已调度保存后兑现。
   */
  /**
   * 渲染全部范围并生成指定 MIME 类型的画布图像，支持水印与另存为。
   * @param {string} type - 可选；输出 MIME 类型，默认 image/png。
   * @returns {Promise<void>} 图像生成完成时结束。
   */
  getCanvas(type) {
    const outputType = type || 'image/png';
    const fileName = this.data.settings.pdfName || 'test';
    return new Promise(resolve => {
      this.table.renderAllRange(this.layerList).then(errorMessage => {
        if (errorMessage) this.custTip(errorMessage);
        const canvas = this.table.el;
        drawLayersToCanvas.call(this, canvas).then(() => {
          const printConfig = this.data.printConfig;
          const watermarkShow = printConfig.watermarkShow;
          const watermarkColor = printConfig.watermarkColor === undefined ? '#E71414' : printConfig.watermarkColor;
          const watermarkText = printConfig.watermarkText === undefined ? '' : printConfig.watermarkText;
          const rotationAngle = printConfig.rotationAngle;
          const fontsize = printConfig.fontsize === undefined ? 20 : printConfig.fontsize;
          // 仅同时配置显示开关与水印内容时在最上层画布绘制；颜色使用半透明混合。
          if (watermarkShow && watermarkText) {
            drawPatternFill({
              cxt: canvas.getContext('2d'),
              text: watermarkText,
              color: hexToRgba(watermarkColor, 0.5),
              boxW: canvas.width,
              boxH: canvas.height,
              fontSize: fontsize,
              angle: rotationAngle,
              hSpacing: 200,
              vSpacing: 150
            });
          }
          const dataUrl = canvas.toDataURL(outputType);
          // 经典下载路径：临时创建带 download 和 href 的 a 元素，挂载后点击再立即移除。
          const downloadImage = () => {
            const anchor = createElement('a').attr('download', fileName).attr('href', dataUrl);
            document.body.appendChild(anchor.el);
            anchor.el.click();
            document.body.removeChild(anchor.el);
          };
          // 文件系统访问 API：按 512 字节切分 Base64 解码结果，组装 PNG Blob 并写入可写流。
          const saveWithPicker = async (encodedImage, saveName, mimeType) => {
            try {
              const binary = atob(encodedImage.replace('data:image/png;base64,', ''));
              const chunks = [];
              for (let offset = 0; offset < binary.length; offset += 512) {
                const slice = binary.slice(offset, offset + 512);
                const bytes = new Array(slice.length);
                for (let index = 0; index < slice.length; index++) bytes[index] = slice.charCodeAt(index);
                chunks.push(new Uint8Array(bytes));
              }
              const blob = new Blob(chunks, {
                type: mimeType
              });
              const fileHandle = await window.showSaveFilePicker({
                suggestedName: `${saveName}.png`
              });
              const writable = await fileHandle.createWritable();
              await writable.write(blob);
              await writable.close();
            } catch (error) {
              const errorText = error && error.toString();
              // 用户主动取消选择文件时不转为下载；其他选择器异常沿用旧下载回退。
              if (!(errorText && errorText.includes('The user aborted a request'))) downloadImage();
            }
          };
          resolve();
          if (dataUrl.length < 10) {
            this.custTip('图片生成失败');
          } else if (typeof window.showOpenFilePicker === 'function' && window.enableSaveAsOpen) {
            saveWithPicker(dataUrl, fileName, outputType);
          } else {
            downloadImage();
          }
        });
      });
    });
  }
  /**
   * 把合计值同步给填表视图与分页栏。
   * @param {Object} value - 合计记录。
   * @returns {void} 
   */
  updateTotalRecord(value) {
    this.fillFormView?.updateTotalRecord(value);
    this.rpbar.updateTotalRecord(value);
  }
  /**
   * 写入单元格表达式内容并同步到数据模型。
   * @param {string} value - 表达式值。
   * @returns {void} 
   */
  setCellExpContent(value) {
    const data = this.data;
    const editor = this.editor;
    const expressionCellInfo = data.expressionCellInfo;
    if (expressionCellInfo) {
      let text = expressionCellInfo.text;
      text = expressionCellInfo.exp.replace(/\(.*\)/, `((${value})`);
      editor.setText(text, text.length - 2);
      expressionCellInfo.text = text;
      this.focusing = true;
    } else console.log("没有激活的单元格表达式，所以传值无效~");
  }
}
