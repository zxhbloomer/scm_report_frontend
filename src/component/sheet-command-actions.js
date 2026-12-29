/**
 * 工作表命令分发与通用编辑动作。
 * 这些函数由工作表及其工具栏以 `this` 为当前工作表实例调用，负责保留旧版交互顺序与回调参数。
 */
import { isSafari } from '../core/app-utils.js';
import { activateSelectedCell } from './sheet-interaction-actions.js';
import { openViewSetting } from './sheet-pointer-actions.js';
import {
  applyPaintFormat,
  assignSelectedCells,
  clearSheetClipboard,
  copySelection,
  deleteSelectedCellProperty,
  emitPrintSetting,
  refreshSheetLayout,
  toggleCustomGroupExpression,
} from './sheet-range-actions.js';
import { uploadExcelFile, uploadInsertedImage } from './sheet-layer-persistence.js';

/**
 * 执行行列结构、单元格属性等工具栏命令。
 * @param {string} command 结构命令标识。
 * @param {number} amount 插入行列时的数量；非正数按一行或一列处理。
 * @returns {void}
 */
export function runStructureCommand(command, amount) {
  const sheetData = this.data;
  switch (command) {
    case 'insert-row':
      sheetData.insert('row', amount > 0 ? amount : 1);
      break;
    case 'delete-row':
      sheetData.delete('row');
      break;
    case 'insert-column':
      sheetData.insert('column', amount > 0 ? amount : 1);
      break;
    case 'delete-column':
      sheetData.delete('column');
      break;
    case 'delete-cell':
      sheetData.deleteCell();
      break;
    case 'delete-cell-format':
      sheetData.deleteCell('format');
      break;
    case 'delete-cell-configAndFormat':
      sheetData.deleteCell('configAndFormat');
      sheetData.deleteConfig();
      break;
    case 'delete-cell-text': {
      sheetData.deleteCell('text');
      // 仅删除文本命令会清理空行并对齐文本编辑器，其他结构命令不触发这两步。
      if (sheetData.isSubmitForm != 1) sheetData.clearUndefinedRow();
      const selector = this.selector;
      this.vmTextEditor?.handleHitTarget(selector.indexes[0], selector.indexes[1]);
      break;
    }
    case 'cell-printable':
    case 'cell-non-printable':
    case 'cell-editable':
    case 'cell-non-editable': {
      const selectionRange = this.selector.range;
      sheetData.changeData(() => {
        selectionRange.each((row, column) => {
          if (sheetData.rows.get(row) !== null) {
            const cell = sheetData.rows.getCell(row, column);
            console.log('CELL', cell);
            if (cell !== null) {
              // 同一选区可批量切换可打印或可编辑标志，另一个标志保持不变。
              if (command === 'cell-printable') cell.printable = true;
              else if (command === 'cell-non-printable') cell.printable = false;
              else if (command === 'cell-editable') cell.editable = true;
              else cell.editable = false;
            }
          }
        });
      });
      break;
    }
  }
  clearSheetClipboard.call(this);
  refreshSheetLayout.call(this);
}

/**
 * 根据当前选区终点刷新积木扩展菜单各菜单项的禁用状态。
 * @returns {void}
 */
export function updateLoopBlockPopupState() {
  const selector = this.selector;
  if (selector.cellRect.ri >= 0 && selector.cellRect.ci >= 0) {
    this.loopBlockMenu.disabledMenuItem({ disabledArr: ['hiddenRows', 'hiddenCols'] });
  } else {
    if (selector.cellRect.ri === -1) this.loopBlockMenu.disabledMenuItem({ disabledArr: ['delete-row', 'hiddenRows'] });
    if (selector.cellRect.ci === -1) this.loopBlockMenu.disabledMenuItem({ disabledArr: ['delete-col', 'hiddenCols'] });
  }
}

/**
 * 将分页栏配置中的行内样式和类名应用到当前分页栏。
 * @param {object} config 分页栏配置，可包含 style 映射和 clazz 类名数组。
 * @returns {void}
 */
export function applyPaginationBarConfig(config) {
  if (typeof config === 'object') {
    if (config.style) {
      Object.keys(config.style).forEach((styleKey) => {
        this.rpbar.addStyle(styleKey, config.style[styleKey]);
      });
    }
    if (config.clazz) {
      config.clazz.forEach((className) => {
        this.rpbar.addClass(className);
      });
    }
  }
}

/**
 * Safari 打印前提醒用户手动取消浏览器页眉页脚；每个浏览器存储只提示一次。
 * @returns {void}
 */
export function showSafariPrintTip() {
  if (isSafari() && !localStorage.getItem('safariPrintTipFlag')) {
    window.vm = window.vm || new window.Vue();
    window.vm.$Message.warning({
      render: (createElement) => createElement('div', { class: 'jm-sheet-tips-text' }, 'Safari浏览器须手动去掉勾选页眉页脚，才能打印正常'),
      duration: 4,
    });
    localStorage.setItem('safariPrintTipFlag', 1);
  }
}

/**
 * 更新自动筛选条件并刷新工作表布局。
 * @param {number} row 筛选列所在行。
 * @param {number} column 筛选列索引。
 * @param {string|null} filter 筛选关键字。
 * @param {string|null} sort 排序方向。
 * @returns {void}
 */
export function changeAutoFilter(row, column, filter, sort) {
  this.data.setAutoFilter(row, column, filter, sort);
  refreshSheetLayout.call(this);
}

/**
 * 将垂直滚动条的底部位置同步为当前可见高度。
 * @returns {void}
 */
export function syncVerticalScrollbarHeight() {
  this.verticalScrollbar.bottom(this.verticalScrollbar.height());
}

/**
 * 提交文本编辑器内容；仅完成态触发重绘，数据库公式额外触发校验。
 * @param {string} text 编辑后的文本。
 * @param {string} [status='finished'] 编辑状态，例如 editing 或 finished。
 * @returns {void}
 */
export function updateEditorText(text, status = 'finished') {
  const sheetData = this.data;
  if (sheetData.settings.readOnly !== true) {
    if (text && String(text).startsWith('=DB')) {
      const selector = this.selector;
      const row = selector.indexes[0];
      const column = selector.indexes[1];
      this.onValidate('editor', { ri: row, ci: column, text });
    }
    sheetData.setSelectedCellText(text, status);
    if (status === 'finished') this.table.render();
  }
}

/**
 * 执行导出、打印、滑块和分页等通用工作表命令。
 * @param {string|object} command 命令标识或含 type 的命令对象。
 * @param {*} value 命令附加参数，如滑块值或分页尺寸。
 * @returns {void}
 */
export function runSheetCommand(command, value) {
  let originalCommand = null;
  let action = command;
  if (typeof action === 'object') {
    originalCommand = action;
    action = action.type;
  }
  const sheetData = this.data;
  switch (action) {
    case 'exportExcel_page':
      this.onExportExcelPage(sheetData.settings);
      break;
    case 'back_previous':
      this.onSettingEvent('back_previous');
      break;
    case 'tip':
      this.custTip(value);
      break;
    case 'exportExcel_pdf':
    case 'zoom_print':
    case 'all_zoom_print':
      if (action === 'zoom_print') {
        window.x.spreadsheet.isZoomPrint = 1;
        showSafariPrintTip();
      } else if (action === 'all_zoom_print') {
        window.x.spreadsheet.isAllZoomPrint = 1;
        showSafariPrintTip();
      }
      this.onSettingEvent('pdf', action === 'exportExcel_pdf' ? 'pdf' : action);
      break;
    case 'export_img':
      this.onSettingEvent('export_img');
      break;
    case 'exportText_pdf':
      this.onSettingEvent('iText_pdf');
      break;
    case 'exportExcel_all':
      this.onExportExcelAll(sheetData.settings);
      break;
    case 'exportExcel_bigData':
      this.onExportBigDataExcel(sheetData.settings);
      break;
    case 'print_screen':
      this.verticalScrollbar.move({ top: 0 });
      setTimeout(() => {
        const cellLayers = this.table.cellLayerList;
        sheetData.printPage(this.rpbar, this.layerList, cellLayers && cellLayers.length > 0);
      }, 500);
      break;
    case 'pdf':
      sheetData.saveAsPdf(this.rpbar, this.layerList, this.data.settings.pdfName);
      break;
    case 'print_all':
      this.onSettingEvent('print_all');
      break;
    case 'print_selector':
      sheetData.printPageArea(this.rpbar, this.layerList);
      break;
    case 'print_table':
    case 'print':
    case 'print_current':
      showSafariPrintTip();
      if (action === 'print_current') window.x.spreadsheet.print_current = true;
      this.onSettingEvent('print_table');
      break;
    case 'slider':
      sheetData.changePrintDegree(value);
      break;
    default:
      if (['last', 'next', 'first', 'end', 'pageSize'].includes(action)) {
        const pageInput = this.rpbar.btn_input.input.el;
        const settings = sheetData.settings;
        let pageResult = settings.getPageResult;
        if (!pageResult && typeof pageResult !== 'function') pageResult = () => {};
        const firstButton = this.rpbar.btn_first.btn.el;
        const nextButton = this.rpbar.btn_next.btn.el;
        const lastButton = this.rpbar.btn_last.btn.el;
        const endButton = this.rpbar.btn_end.btn.el;
        const total = settings.total === undefined ? 1 : settings.total;
        firstButton.disabled = false;
        nextButton.disabled = false;
        lastButton.disabled = false;
        endButton.disabled = false;
        let pageNumber = Number(settings.page || 1);
        if (action === 'last') {
          pageNumber -= 1;
          if (pageNumber <= 1) {
            firstButton.disabled = true;
            lastButton.disabled = true;
            pageNumber = 1;
          }
        } else if (action === 'next') {
          pageNumber += 1;
          if (pageNumber >= total) {
            nextButton.disabled = true;
            endButton.disabled = true;
          }
        } else if (action === 'first') {
          pageNumber = 1;
          firstButton.disabled = true;
          lastButton.disabled = true;
        } else if (action === 'end') {
          pageNumber = total;
          nextButton.disabled = true;
          endButton.disabled = true;
        } else if (action === 'pageSize') {
          settings.pageSize = originalCommand.key;
        }
        pageInput.value = pageNumber;
        sheetData.settings.page = pageNumber;
        pageResult(pageNumber, settings.pageSize, action);
      }
      break;
  }
}

/**
 * 工具栏按钮的统一动作入口，将按钮标识映射到工作表功能。
 * @param {string} action 工具栏按钮的 tag。
 * @param {*} value 按钮传来的参数，如颜色、格式、勾选态、文件或命令对象。
 * @returns {void}
 */
export function handleToolbarAction(action, value) {
  const sheetData = this.data;
  switch (action) {
    case 'undo':
      this.undo();
      break;
    case 'redo':
      this.redo();
      break;
    case 'print-setting':
      emitPrintSetting.call(this);
      break;
    case 'view-setting':
      openViewSetting.call(this);
      break;
    case 'view':
    case 'link':
      break;
    case 'img':
      uploadInsertedImage.call(this, value);
      break;
    case 'uploadExcel': {
      const isExcel = value.type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        || value.type === 'application/vnd.ms-excel';
      if (!isExcel) {
        this.custTip('请选择Excel文件');
        return;
      }
      uploadExcelFile.call(this, value);
      break;
    }
    case 'chart': {
      const cellRect = this.selector.cellRect;
      this.onAddChart({ left: cellRect.left, top: cellRect.top, row: cellRect.ri, col: cellRect.ci });
      break;
    }
    case 'barcode':
      this.addBarcode();
      break;
    case 'qrcode':
      if (value === 'barcode') this.addBarcode();
      else this.addQrcode();
      break;
    case 'cell-exp':
      this.cellExpressHandler();
      break;
    case 'cell-line':
      this.cellLineHandler();
      break;
    case 'save':
      this.saveReportData();
      break;
    case 'print':
      sheetData.printPage(this.layerList);
      break;
    case 'paintformat':
      if (value === true) {
        copySelection.call(this);
        this.el.addClass('gss');
      } else {
        clearSheetClipboard.call(this);
        this.el.removeClass('gss');
      }
      break;
    case 'clearformat':
      if (value === 'clearformat') runStructureCommand.call(this, 'delete-cell-format');
      else if (value === 'clearConfigAndFormat') runStructureCommand.call(this, 'delete-cell-configAndFormat');
      break;
    case 'autofilter':
      this.custTip('此功能正在开发');
      break;
    case 'freeze':
      if (value) this.onSettingEvent('freezeLineColor');
      else this.freeze(false);
      break;
    case 'error':
      this.custTip(value);
      break;
    case 'format':
      if (['img', 'barcode', 'qrcode'].includes(value)) {
        const selection = sheetData.selector;
        this.cellProp(selection.ri, selection.ci, { display: value });
        break;
      }
      handleCellAttributeAction.call(this, action, value);
      break;
    case 'cell-batch-set-rize':
      this.onSettingEvent('batch-size-setting');
      break;
    case 'findReplace':
      this.onSettingEvent('find-replace');
      break;
    case 'fillFormLayout':
      this.setFillFormLayout({ layout: value, isRender: true });
      break;
    case 'customGroup':
      if (value) toggleCustomGroupExpression.call(this, true);
      else {
        toggleCustomGroupExpression.call(this, false);
        this.toolbar.reset();
      }
      this.vmTextEditor?.reloadValue();
      break;
    case 'dynamicMerge':
      if (value) assignSelectedCells.call(this, 'dynamicMerge', 1);
      else {
        deleteSelectedCellProperty.call(this, 'dynamicMerge');
        this.toolbar.reset();
      }
      break;
    default:
      handleCellAttributeAction.call(this, action, value);
      break;
  }
}

/**
 * 更新单元格属性，并复现公式激活、普通格式清理和布局刷新。
 * @param {string} action 单元格属性名。
 * @param {*} value 属性值。
 * @returns {void}
 */
function handleCellAttributeAction(action, value) {
  const sheetData = this.data;
  sheetData.setSelectedCellAttr(action, value);
  if (action === 'formula' && !sheetData.selector.multiple()) activateSelectedCell.call(this);
  if (action === 'format' && value === 'normal') {
    const selection = sheetData.selector;
    this.clearCellFormat(selection.ri, selection.ci);
  }
  refreshSheetLayout.call(this);
}
