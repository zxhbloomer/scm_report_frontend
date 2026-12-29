/**
 * 工作表的指针、选区与工具菜单互动动作。
 * 各动作沿用工作表实例作为动态调用上下文，保留原事件绑定约定。
 */
import { xy2expr } from '../core/alphabet.js';
import { formulaGroupMeta } from '../core/formula-groups.js';
import { JM_SHEET_ID as cssPrefix } from '../config/endpoints.js';
import { parseScaledPixels } from '../render/device-pixel.js';
import { syncSelectionScroll } from './sheet-viewport.js';

/** 模块内复用的公式分组提示节点；与原实现一样按页面共享，不随动作调用重复创建。 */
let activeMarkTooltip = null;

/**
 * 标记当前输入来自单元格而非工具栏控件，影响失焦时的编辑提交路径。
 * @this {object} 当前工作表实例。
 * @returns {void}
 */
export function enableTableCellInput() {
  this.tableCellInput = true;
}

/**
 * 清除单元格输入标记，保留原失焦或菜单动作对编辑状态的约定。
 * @this {object} 当前工作表实例。
 * @returns {void}
 */
export function disableTableCellInput() {
  this.tableCellInput = false;
}

/**
 * 应用单元格选区，并按只读设置选择浏览模式或常规选区模式。
 * @this {object} 当前工作表实例。
 * @param {boolean} extendRange 是否保留原锚点并更新选区终点。
 * @param {number} rowIndex 目标行索引，-1 表示列边界命中。
 * @param {number} colIndex 目标列索引，-1 表示行边界命中。
 * @param {boolean} [updateSelectionIndexes=true] 仅替代选区时使用的索引更新开关。
 * @param {boolean} [updateLastEndpoint=false] 延伸选区时是否更新最后的终点记录。
 * @returns {void}
 */
export function applyCellSelection(extendRange, rowIndex, colIndex, updateSelectionIndexes = true, updateLastEndpoint = false) {
  if (rowIndex === -1 && colIndex === -1) return;
  const { table, selector } = this;
  const settings = this.data.settings;
  if (settings) {
    if (settings.readOnly === true) {
      const cell = this.data.rows.getCell(rowIndex, colIndex);
      if (cell != null && cell.fillForm) return;
      if (!this.data.isSubmitForm && cell != null && cell.text && cell.display === 'img') {
        this.uiViewApp?.viewerImg([cell.text]);
        return;
      }
      if (cell && cell.display && ['richText', 'barcode', 'qrcode', 'img'].includes(cell.display)) return;
      selector.setForReadonly(rowIndex, colIndex);
      return;
    }
    if (settings.readOnlyCol && settings.readOnlyCol.includes(colIndex)) {
      selector.setForReadonly(rowIndex, colIndex);
      return;
    }
  }
  if (extendRange) selector.setEnd(rowIndex, colIndex, updateLastEndpoint);
  else selector.set(rowIndex, colIndex, updateSelectionIndexes);
  this.toolbar.reset();
  table.render();
}

/**
 * 按方向键或扩展键移动当前选区，并通知公式文本编辑器与填表设计器同步命中状态。
 * @this {object} 当前工作表实例。
 * @param {boolean} extendRange 是否从原锚点延伸选区；为真时起点取上次移动位置。
 * @param {string} direction 移动方向：left、right、up、down 或行首、行尾、列首、列尾。
 * @returns {void}
 */
export function moveSelectionByKeyboard(extendRange, direction) {
  const { selector, data } = this;
  let [rowIndex, colIndex] = selector.indexes;
  const { eri: rangeEndRow, eci: rangeEndColumn } = selector.range;
  if (extendRange) [rowIndex, colIndex] = selector.moveIndexes;
  if (direction === 'left') {
    if (colIndex > 0) colIndex -= 1;
  } else if (direction === 'right') {
    if (rangeEndColumn !== colIndex) colIndex = rangeEndColumn;
    if (colIndex < data.cols.len - 1) colIndex += 1;
  } else if (direction === 'up') {
    if (rowIndex > 0) rowIndex -= 1;
  } else if (direction === 'down') {
    if (rangeEndRow !== rowIndex) rowIndex = rangeEndRow;
    if (rowIndex < data.rows.len - 1) rowIndex += 1;
  } else if (direction === 'row-first') {
    colIndex = 0;
  } else if (direction === 'row-last') {
    colIndex = data.cols.len - 1;
  } else if (direction === 'col-first') {
    rowIndex = 0;
  } else if (direction === 'col-last') {
    rowIndex = data.rows.len - 1;
  }
  if (extendRange) selector.moveIndexes = [rowIndex, colIndex];
  // 旧调用只传三个参数，因此这里沿用默认的索引更新和终点记录策略。
  applyCellSelection.call(this, extendRange, rowIndex, colIndex);
  syncSelectionScroll(this);
  this.vmTextEditor?.handleHitTarget(selector.indexes[0], selector.indexes[1]);
  this.fillFormDesign?.clickCell({ ri: rowIndex, ci: colIndex });
}

/**
 * 处理工作表上的指针悬停：位于打印区边线时显示打印列/行调整柄，表格边缘则显示普通调整柄。
 * @this {object} 当前工作表实例。
 * @param {MouseEvent} event 覆盖层收到的鼠标移动事件，使用 buttons、offsetX、offsetY 与命中目标。
 * @returns {void}
 */
export function handleSheetPointerHover(event) {
  if (event.buttons !== 0 || event.target.className === `${cssPrefix}-resizer-hover`) return;
  const pointerX = event.offsetX;
  const pointerY = event.offsetY;
  const { rowResizer, colResizer, tableEl, data } = this;
  const { rows, cols } = data;
  if (pointerX > cols.indexWidth && pointerY > rows.height) {
    rowResizer.hide();
    colResizer.hide();
    const { x: scrollLeft, y: scrollTop } = data.scroll;
    const printColumnOffset = pointerX - (Number(data.printElWidth) - scrollLeft);
    if (printColumnOffset < 62 && printColumnOffset > 58) {
      const bounds = tableEl.box();
      colResizer.printShow({
        left: pointerX,
        top: pointerY - 12.5,
        height: 25,
        width: 8,
        print: true,
      }, { height: bounds.height });
    }
    const printRowOffset = pointerY - (Number(data.printElHeight) - scrollTop);
    if (printRowOffset < 26 && printRowOffset > 24) {
      const bounds = tableEl.box();
      rowResizer.printShow({
        left: pointerX - 12,
        top: pointerY,
        height: 8,
        width: 24,
        print: true,
      }, { width: bounds.width });
    }
    scheduleMarkTooltip.call(this, event);
  } else {
    const bounds = tableEl.box();
    const rect = data.getCellRectByXY(event.offsetX, event.offsetY);
    if (rect.ri >= 0 && rect.ci === -1) {
      rect.width = cols.indexWidth;
      rowResizer.show(rect, { width: bounds.width });
    } else {
      rowResizer.hide();
    }
    if (rect.ri === -1 && rect.ci >= 0) {
      rect.height = rows.height;
      colResizer.show(rect, { height: bounds.height });
    } else {
      colResizer.hide();
    }
  }
}

/**
 * 延时 500ms 在指针附近显示标记数据的公式分组提示；沿用旧实现，每次悬停都会新建定时器。
 * @this {object} 当前工作表实例。
 * @param {MouseEvent} event 触发定位的鼠标移动事件。
 * @returns {void}
 */
export function scheduleMarkTooltip(event) {
  const data = this.data;
  const columnOffset = parseScaledPixels(event.offsetX) - parseScaledPixels(data.cols.indexWidth);
  const rowOffset = parseScaledPixels(event.offsetY) - parseScaledPixels(data.rows.height);
  const toCssPixels = (value) => window.devicePixelRatio === 1 ? value : value / window.devicePixelRatio;
  if (!data.markData.length) return;
  const sheet = this;
  /**
   * 定时器触发时重新确认标记仍存在，并在命中范围内更新或创建提示节点。
   * @returns {void}
   */
  function updateMarkTooltip() {
    if (!data.markData.length) return;
    const markedCell = data.markData.find((mark) => {
      const [top, left, bottom, right] = mark.rect;
      return columnOffset >= right - 5 && columnOffset <= left && rowOffset >= top && rowOffset <= bottom + 5;
    });
    if (markedCell) {
      const [top, , , right] = markedCell.rect;
      const descriptor = formulaGroupMeta[markedCell.markKey];
      const topPosition = top + parseScaledPixels(data.rows.height);
      const leftPosition = right + parseScaledPixels(data.cols.indexWidth);
      const scaledLeft = toCssPixels(leftPosition);
      const scaledTop = toCssPixels(topPosition);
      if (activeMarkTooltip) {
        activeMarkTooltip.innerHTML = descriptor.desc;
        activeMarkTooltip.style = `left:${scaledLeft}px;top:${scaledTop}px;display:block;transform:translate(-50%, 10px);`;
      } else {
        const tooltip = document.createElement('div');
        tooltip.className = `${cssPrefix}-tooltip`;
        tooltip.innerHTML = descriptor.desc;
        tooltip.style = `left:${scaledLeft}px;top:${scaledTop}px;`;
        sheet.el.el.appendChild(tooltip);
        activeMarkTooltip = tooltip;
      }
    } else if (activeMarkTooltip) {
      activeMarkTooltip.style = 'display:none;';
    }
  }
  setTimeout(updateMarkTooltip, 500);
}

/**
 * 将鼠标命中位置对应的函数分组或单元格引用写入表达式编辑器。
 * @this {object} 当前工作表实例。
 * @param {MouseEvent} event 表达式面板点击事件；修饰键用于在单元格分组中追加而非替换引用。
 * @returns {void}
 */
export function insertFormulaFunctionAtPointer(event) {
  const { data, editor } = this;
  enableTableCellInput.call(this);
  const { ri: rowIndex, ci: colIndex } = data.getCellRectByXY(event.offsetX, event.offsetY);
  const cell = data.getCell(rowIndex, colIndex);
  const expressionCellInfo = data.expressionCellInfo;
  let expressionText = expressionCellInfo.text;
  const directReferenceTypes = ['date', 'math', 'str', 'color', 'condition', 'judge'];
  if (rowIndex === -1 || colIndex === -1) {
    editor.setText(expressionText, expressionText.length - 2);
    return;
  }
  if (expressionCellInfo.type === 'cell') {
    const reference = xy2expr(colIndex, rowIndex);
    if (event.metaKey || event.ctrlKey) {
      expressionText = expressionText.replace(/\(.*\)/, (matched) => {
        const parameters = matched.replace(/\(|\)/g, '');
        if (parameters.includes(reference)) return `(${parameters})`;
        const separator = parameters.length ? ',' : '';
        return `(${parameters}${separator}${reference})`;
      });
    } else {
      expressionText = expressionText.replace(/\(.*\)/, `(${reference})`);
    }
    editor.setText(expressionText, expressionText.length - 2);
    expressionCellInfo.text = expressionText;
  } else if (expressionCellInfo.type === 'db') {
    if (cell != null && cell.text) {
      if (/^[#|$]{.+}$/.test(cell.text)) {
        expressionText = expressionText.replace(/\(.*\)/, `(${cell.text})`);
        editor.setText(expressionText, expressionText.length - 2);
        expressionCellInfo.text = expressionText;
      } else {
        editor.setText(expressionText, expressionText.length - 2);
      }
    } else {
      editor.setText(expressionText, expressionText.length - 2);
    }
  } else if (directReferenceTypes.includes(expressionCellInfo.type)) {
    const reference = xy2expr(colIndex, rowIndex);
    expressionText = expressionText.replace(/\(.*\)/, `(${reference})`);
    editor.setText(expressionText, expressionText.length - 2);
    expressionCellInfo.text = expressionText;
  } else {
    editor.setText(expressionText, expressionText.length - 2);
  }
}

/**
 * 发出导出配置设置事件，交由现有工具栏设置流程处理。
 * @this {object} 当前工作表实例。
 * @returns {void}
 */
export function openExportSetting() {
  this.onSettingEvent('export-config');
}

/**
 * 打开视图设置：填表提交模式显示设计器模态框，其余模式发出带分页配置的视图设置事件。
 * @this {object} 当前工作表实例。
 * @returns {void}
 */
export function openViewSetting() {
  if (this.data.isSubmitForm) {
    this.vmUiDesign?.showViewToolbarSettingsModal();
  } else {
    const { rpbar } = this.data;
    this.onSettingEvent('view-setting', rpbar);
  }
}

/**
 * 清除历史合并单元格，并在确有历史项时以旧版的 JSON 数组文本提示用户。
 * @this {object} 当前工作表实例。
 * @returns {void}
 */
export function clearHistoryMerges() {
  const sheet = this;
  this.data.clearMerge().then(
    /**
     * 接收异步清除结果；仅当确有历史合并项时显示旧版 JSON 数组文案。
     * @param {Array<unknown>} clearedMerges 旧数据层返回的清除了的合并单元格集合。
     * @returns {void}
     */
    function reportClearedMerges(clearedMerges) {
      if (clearedMerges.length > 0) sheet.custTip(`清除历史合并单元格:${JSON.stringify(clearedMerges)}`);
    },
  );
}

/**
 * 在指针的积木菜单位置显示菜单，位置缺失时隐藏菜单。
 * @this {object} 当前工作表实例。
 * @param {number} rowIndex 触发行索引，透传给积木菜单以计算可用项。
 * @param {{ top: number, left: number } | undefined} position 鼠标位置；无位置时关闭菜单。
 * @returns {void}
 */
export function positionLoopBlockMenu(rowIndex, position) {
  if (position) {
    this.loopBlockMenu.setPosition(position.left, position.top, rowIndex);
  } else {
    this.loopBlockMenu.hide();
  }
}
