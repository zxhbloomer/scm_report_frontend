import { maxValue, rangeRelation, mergeExcludedRanges, excludeRange } from '../core/app-utils.js';
import { refreshVerticalScrollbar, refreshHorizontalScrollbar, resetViewport } from './sheet-viewport.js';
import { showSheetToast } from './sheet-toast.js';

/**
 * 计算包含合并单元格占位和可见文本的表格范围，并累加默认列宽。
 *
 * @param {object} rawRows 行集合；原实现会移除 rows.len。
 * @param {number} defaultWidth 未设置列宽时采用的宽度。
 * @returns {{width: number, maxCol: number|undefined, maxRow: number}} 内容宽度及行列边界。
 */
export function measureExpandedSheetBounds(rawRows, defaultWidth) {
  const rows = rawRows.rows;
  delete rows.len;
  let width = 0;
  let maxCol = 0;
  let maxRow = 0;
  let cellStorageKeys = [];
  Object.keys(rows).forEach((rowKey) => {
    const cells = Object.assign({}, rows[rowKey].cells);
    for (const cellKey in cells) {
      if (cells[cellKey].text) {
        if (cells[cellKey].merge) {
          cells[cells[cellKey].merge[1] + parseInt(cellKey)] = { text: ' ' };
        }
      } else {
        delete cells[cellKey];
      }
    }
    cellStorageKeys = cellStorageKeys.concat(Object.keys(cells));
    const rowNumber = parseInt(rowKey);
    if (rowNumber && rowNumber > maxRow) maxRow = rowNumber;
  });
  if (cellStorageKeys) {
    maxCol = maxValue(cellStorageKeys);
    const columns = rawRows.cols;
    let totalWidth = 0;
    for (let column = 0; column <= maxCol; column += 1) {
      totalWidth += columns[column] ? columns[column].width : defaultWidth;
    }
    width = totalWidth;
  }
  return { width, maxCol, maxRow };
}

/**
 * 按只读模式和内容范围调整网格行列数量与滚动条状态。
 * @this {object} 当前工作表实例。
 * @param {object} rows 工作表的行集合。
 * @returns {void}
 */
export function updateSheetGridDimensions(rows) {
  if (this.data.settings.readOnly) {
    const bounds = measureExpandedSheetBounds(rows, this.data.settings.col.width);
    const allRange = this.data.allRange;
    let maxCol = bounds.maxCol;
    let maxRow = bounds.maxRow;
    const endCol = allRange.eci;
    const endRow = allRange.eri;
    if (endCol && endCol > maxCol) maxCol = endCol;
    if (endRow && endRow > maxRow) maxRow = endRow;
    rows.cols.len = parseInt(maxCol) + 3;
    if (bounds.width > this.data.settings.view.width()) {
      this.horizontalScrollbar.setDisabled(false);
      this.verticalScrollbar.setIncreaseNum(0);
    } else {
      this.horizontalScrollbar.setDisabled(true);
      this.verticalScrollbar.setIncreaseNum(15);
    }
    rows.rows.len = parseInt(maxRow) + 5;
    this.verticalScrollbar.move({ top: 0 });
  } else {
    rows.cols.len = this.data.settings.col.len;
  }
}

/**
 * 将尺寸变化同步到画布区域、打印区、滚动条、选择器和填表设计视图。
 * @this {object} 当前工作表实例。
 * @param {number} paperWidth 新的打印纸张宽度。
 * @returns {void}
 */
export function refreshSheetLayout(paperWidth) {
  const tableOffset = this.getTableOffset();
  const rect = this.getRect();
  this.tableEl.attr(rect);
  this.overlayerEl.offset(rect);
  this.overlayerCEl.offset(tableOffset);
  if (this.fillFormDesign) this.fillFormDesign.setViewAreaRize(tableOffset);
  this.el.css('width', rect.width + 'px');
  refreshVerticalScrollbar(this);
  refreshHorizontalScrollbar(this);
  resetViewport(this);
  this.table.render(this.data.printPaperWidth, this.data.printPaperHeight, paperWidth);
  this.toolbar.reset();
  this.selector.reset();
  if (this.rpbar && this.data.settings.readOnly == 1) this.rpbar.reset();
  if (this.fillFormDesign) this.fillFormDesign.setPageJson(this.data.rows.getData());
}

/** 清除数据剪贴板并隐藏选择区剪贴提示。 @this {object} @returns {void} */
export function clearSheetClipboard() { this.data.clearClipboard(); this.selector.hideClipboard(); }

/** 发送当前背景配置事件。 @this {object} @returns {void} */
export function emitBackgroundSetting() { this.onSettingEvent('background', this.background.getInfo()); }

/** 发送当前打印配置事件。 @this {object} @returns {void} */
export function emitPrintSetting() { this.onSettingEvent('print-setting', this.data.printConfig); }

/**
 * 逐行逐列遍历包含端点在内的矩形选区。
 * @param {object} range 选区坐标。
 * @param {(row: number, col: number) => void} callback 单元格访问回调。
 * @returns {void}
 */
export function iterateCellRange(range, callback) {
  for (let column = range.sci; column <= range.eci; column += 1) {
    for (let row = range.sri; row <= range.eri; row += 1) callback(row, column);
  }
}

/**
 * 查找当前选区首个带 #{...} 的数据源名称。
 * @this {object} @returns {string} 数据源名称；没有时为空字符串。
 */
export function findSelectedDataSource() {
  const data = this.data;
  const range = this.selector.range;
  let result = '';
  for (let column = range.sci; column <= range.eci && result === ''; column += 1) {
    for (let row = range.sri; row <= range.eri; row += 1) {
      const cell = data.getCell(row, column);
      if (cell && cell.text && cell.text.includes('#{')) {
        let boundary = cell.text.indexOf('.');
        if (boundary < 0) boundary = cell.text.indexOf('_index');
        result = cell.text.substring(2, boundary);
        break;
      }
    }
  }
  return result;
}

/**
 * 收集当前选区中不重复的数据源名称。
 * @this {object} @returns {string[]} 去重后的数据源名称。
 */
export function collectSelectedDataSources() {
  const data = this.data;
  const range = this.selector.range;
  const result = [];
  for (let column = range.sci; column <= range.eci; column += 1) {
    for (let row = range.sri; row <= range.eri; row += 1) {
      const cell = data.getCell(row, column);
      if (cell && cell.text && cell.text.includes('#{')) {
        let boundary = cell.text.indexOf('.');
        if (boundary < 0) boundary = cell.text.indexOf('_index');
        const sourceName = cell.text.substring(2, boundary);
        if (!result.some((entry) => entry === sourceName)) result.push(sourceName);
      }
    }
  }
  return result;
}

/**
 * 从范围对象中摘取指定的已有字段。
 * @param {object} source 原范围或范围对象。
 * @param {string[]} keys 要复制的字段名。
 * @returns {object} 新对象。
 */
export function pickRangeFields(source, keys) {
  return keys.reduce((result, key) => { if (key in source) result[key] = source[key]; return result; }, {});
}

/**
 * 将选区设为分版区，登记分版块并触发重绘。
 * @this {object} @returns {void}
 */
export function applyZonedEdition() {
  const data = this.data;
  const selector = this.selector;
  const table = this.table;
  const index = data.getNextLoopBlockIndex('zonedEditionList');
  const record = pickRangeFields(selector.range, ['sci', 'sri', 'eci', 'eri']);
  if (data.isDuplicateLoopBlock(record, 'zonedEditionList')) {
    this.custTip('该区域已存在分版设定，无法重复设置!');
  } else {
    iterateCellRange(selector.range, (row, col) => {
      const cell = data.getCell(row, col);
      if (cell) cell.zonedEdition = index;
      else data.setCustomCell(row, col, { text: ' ', zonedEdition: index });
    });
    const source = findSelectedDataSource.call(this);
    if (source) record.db = source;
    record.index = index;
    data.addLoopBlock(record, 'zonedEditionList');
    table.render();
  }
}

/**
 * 清除选区中首个分版编号对应的分版登记。
 * @this {object} @returns {void}
 */
export function removeZonedEdition() {
  const data = this.data;
  let index = 0;
  iterateCellRange(this.selector.range, (row, col) => {
    const cell = data.getCell(row, col);
    if (cell) { if (index == 0) index = cell.zonedEdition; cell.zonedEdition = 0; }
  });
  const removed = data.cancleLoopBlock(index, 'zonedEditionList');
  resetRangeMarker.call(this, removed, 'zonedEdition');
  this.table.render();
}

/**
 * 清空指定范围内单元格的登记属性。
 * @param {object} removed 待清理的范围或空值。
 * @param {string} property 属性名。
 * @this {object}
 * @returns {void}
 */
export function resetRangeMarker(removed, property) {
  if (removed) {
    for (let row = removed.sri; row <= removed.eri; row += 1) {
      for (let col = removed.sci; col <= removed.eci; col += 1) {
        const cell = this.data.getCell(row, col);
        if (cell) cell[property] = 0;
      }
    }
  }
}

/**
 * 给选区内含数据源表达式的区域设置循环块。
 * @param {number} loopTime 循环次数；假值时沿用默认。
 * @this {object}
 * @returns {void}
 */
export function applyLoopBlock(loopTime) {
  const source = findSelectedDataSource.call(this);
  if (source && source.length != 0) {
    const data = this.data;
    const index = data.getNextLoopBlockIndex();
    const record = pickRangeFields(this.selector.range, ['sci', 'sri', 'eci', 'eri']);
    if (data.isDuplicateLoopBlock(record)) {
      this.custTip('该区域已存在循环块，无法重复设置!');
    } else {
      iterateCellRange(this.selector.range, (row, col) => {
        const cell = data.getCell(row, col);
        if (cell) cell.loopBlock = index;
        else data.setCustomCell(row, col, { text: '', loopBlock: index });
      });
      record.index = index;
      record.db = source;
      if (loopTime) record.loopTime = parseInt(loopTime);
      data.addLoopBlock(record);
      const sources = collectSelectedDataSources.call(this);
      if (sources.length > 1 && this.onLoopBlockChooseDbCode) {
        this.onLoopBlockChooseDbCode(sources, (selected) => { record.db = selected; });
      }
    }
  } else {
    this.custTip('该区域无数据表达式，无法设置循环块!');
  }
}

/**
 * 清除选区内首个循环块编号对应的循环块。
 * @this {object} @returns {void}
 */
export function removeLoopBlock() {
  const data = this.data;
  let index = 0;
  iterateCellRange(this.selector.range, (row, col) => {
    const cell = data.getCell(row, col);
    if (cell) { if (index == 0) index = cell.loopBlock; cell.loopBlock = 0; }
  });
  data.cancleLoopBlock(index);
  this.table.render();
}

/**
 * 给所有已存在的选中单元格写入同一属性值。
 * @param {string} property 属性名。
 * @param {*} value 新值。
 * @this {object}
 * @returns {void}
 */
export function assignSelectedCells(property, value) {
  const data = this.data;
  iterateCellRange(this.selector.range, (row, col) => {
    const cell = data.getCell(row, col);
    if (cell) cell[property] = value;
  });
}

/**
 * 切换表单自定义分组表达式，并重绘表格。
 * @param {number} mode 1 为包装 customGroup，其余值移除包装。
 * @this {object}
 * @returns {void}
 */
export function toggleCustomGroupExpression(mode) {
  const data = this.data;
  iterateCellRange(this.selector.range, (row, col) => {
    const cell = data.getCell(row, col);
    if (cell && cell.text) {
      const trimmed = cell.text.trim();
      if (trimmed.startsWith('#{') && trimmed.endsWith('}')) {
        const parts = trimmed.split('.');
        if (parts.length == 2) {
          if (mode == 1) {
            const field = parts[1].replace('}', '');
            if (!field.includes('customGroup')) cell.text = parts[0] + '.customGroup(' + field + ')}';
          } else {
            const field = parts[1].replace('customGroup(', '').replace(')', '');
            cell.text = parts[0] + '.' + field;
          }
        }
      }
    }
  });
  this.table.render();
}

/**
 * 设置或清除选区的固定打印行，并重绘表格。
 * @param {boolean|string} printType 严格等于 true 表示表头固定，否则按表尾处理。
 * @param {boolean} enabled 是否启用。
 * @this {object}
 * @returns {void}
 */
export function setFixedPrintRows(printType, enabled) {
  console.log(printType, enabled);
  const data = this.data;
  const selector = this.selector;
  const table = this.table;
  if (enabled === true) {
    const range = cloneSelectionRange(selector);
    data.setFixedPrintRows(printType, range);
    iterateCellRange(selector.range, (row, col) => {
      let cell = data.getCell(row, col);
      if (cell) { if (printType === true) cell.fixedHead = 1; else cell.fixedTail = 1; }
      else {
        cell = { text: '' };
        if (printType === true) cell.fixedHead = 1; else cell.fixedTail = 1;
        data.setCustomCell(row, col, cell);
      }
    });
  } else {
    data.clearFixedPrintRows(printType);
  }
  table.render();
}

/**
 * 设置或取消选区的隐藏单元格标记。
 * @param {boolean} hide 是否隐藏。
 * @this {object}
 * @returns {void}
 */
export function toggleHiddenCells(hide) {
  const data = this.data;
  const selector = this.selector;
  const range = cloneSelectionRange(selector);
  if (!data.hiddenCells) {
    const missing = data.hiddenCells === null ? 'null' : 'undefined';
    throw new TypeError(`Cannot read properties of ${missing} (reading '@@iterator')`);
  }
  data.hiddenCells = data.hiddenCells.concat(range);
  iterateCellRange(selector.range, (row, col) => {
    let cell = data.getCell(row, col);
    if (hide) {
      if (!cell) cell = { text: '' };
      cell.hidden = 1;
      data.setCustomCell(row, col, cell);
    } else {
      delete cell.hidden;
      let length = data.hiddenCells.length;
      for (let index = 0; index < length; index += 1) {
        const hidden = data.hiddenCells[index];
        if (range.some((entry) => entry.sri == hidden.sri && entry.sci == hidden.sci && entry.eri == hidden.eri && entry.eci == hidden.eci)) {
          data.hiddenCells.splice(index, 1);
          index -= 1;
          length -= 1;
        }
      }
    }
  });
  this.table.render();
}

/**
 * 切换当前选区行的隐藏区间登记。
 * @param {boolean} hide 是否隐藏。
 * @this {object}
 * @returns {void}
 */
export function toggleHiddenRows(hide) {
  const data = this.data;
  const range = this.selector.range;
  const key = range.sri + ':' + range.eri;
  if (hide) data.hidden.rows = data.hidden.rows.length ? mergeExcludedRanges(data.hidden.rows, range.sri, range.eri) : [key];
  else data.hidden.rows = excludeRange(data.hidden.rows, range.sri, range.eri);
  this.table.render();
}

/**
 * 切换当前选区列的隐藏区间登记。
 * @param {boolean} hide 是否隐藏。
 * @this {object}
 * @returns {void}
 */
export function toggleHiddenColumns(hide) {
  const data = this.data;
  const range = this.selector.range;
  const key = range.sci + ':' + range.eci;
  if (hide) data.hidden.cols = data.hidden.cols.length ? mergeExcludedRanges(data.hidden.cols, range.sci, range.eci) : [key];
  else data.hidden.cols = excludeRange(data.hidden.cols, range.sci, range.eci);
  this.table.render();
}

/**
 * 添加或移除与当前选区相交的子表/集合登记。
 * @param {boolean} enabled 是否添加。
 * @this {object}
 * @returns {void}
 */
export function updateGroupedSelection(enabled) {
  const data = this.data;
  const groupContainer = data.recordSubTableOrCollection;
  const selector = data.selector;
  const range = selector.range;
  if (enabled) {
    for (let index = 0, length = groupContainer.group.length; index < length; index += 1) {
      const group = groupContainer.group[index];
      if (rangeRelation(selector.range, group) != 'empty') {
        window.vm.$Message.warning({ content: '选区内已有子表\\集合，不可再设置~' });
        return;
      }
      if ((range.eri >= group.sri && range.eri <= group.eri) || (range.sri >= group.sri && range.sri <= group.eri)) {
        window.vm.$Message.warning({ content: '选区所在的行已有子表\\集合，不可再设置~' });
        return;
      }
    }
    groupContainer.group.push({ sri: range.sri, sci: range.sci, eri: range.eri, eci: range.eci });
    groupContainer.group.sort((left, right) => left.sri - right.sri);
  } else {
    for (let index = 0, length = groupContainer.group.length; index < length; index += 1) {
      const relation = rangeRelation(range, groupContainer.group[index]);
      if (['equal', 'contain', 'intersect'].includes(relation)) { groupContainer.group.splice(index, 1); index -= 1; length -= 1; }
    }
  }
  groupContainer.range = groupContainer.group;
  groupContainer.record = groupContainer.group;
  this.table.render();
}

/**
 * 复制选择器的基础选区坐标。
 * @param {object} selector 选择器实例。
 * @returns {Array<object>} 包含四个边界的单元素坐标列表。
 */
export function cloneSelectionRange(selector) {
  const range = selector.range;
  return [{ sri: range.sri, sci: range.sci, eri: range.eri, eci: range.eci }];
}

/**
 * 删除选区内已有单元格的指定属性。
 * @param {string} property 属性名。
 * @this {object}
 * @returns {void}
 */
export function deleteSelectedCellProperty(property) {
  const data = this.data;
  iterateCellRange(this.selector.range, (row, col) => {
    const cell = data.getCell(row, col);
    if (cell) delete cell[property];
  });
}

/** 复制当前选区内容并显示剪贴提示。 @this {object} @returns {void} */
export function copySelection() { this.data.copy(); this.selector.showClipboard(); }

/** 剪切当前选区内容并显示剪贴提示。 @this {object} @returns {void} */
export function cutSelection() { this.data.cut(); this.selector.showClipboard(); }

/**
 * 将剪贴板内容粘贴到当前选区，成功后同步布局。
 * @param {string} [type] 粘贴类型，例如 format 或 cut。
 * @this {object}
 * @returns {void}
 */
export function pasteSelection(type) {
  const succeeded = this.data.paste(type, (message) => { showSheetToast('Tip', message); });
  if (succeeded) refreshSheetLayout.call(this);
}

/**
 * 工具栏格式刷启用时执行格式粘贴并退出格式刷状态。
 * @this {object} @returns {void}
 */
export function applyPaintFormat() {
  if (!this.toolbar.paintformatActive()) return;
  pasteSelection.call(this, 'format');
  clearSheetClipboard.call(this);
  this.toolbar.paintformatToggle();
  this.el.removeClass('gss');
}

/**
 * 判断点是否在图层矩形内部（边界包含）。
 * @param {object} rect 图层定位尺寸。
 * @param {{x: string|number, y: string|number}} point 坐标。
 * @returns {boolean} 点是否落在矩形内。
 */
export function isPointInLayerRect(rect, point) {
  const width = rect.width;
  const height = rect.height;
  let top = rect.top;
  let left = rect.left;
  const bottom = parseInt(top) + parseInt(height);
  const right = parseInt(left) + parseInt(width);
  let pointX = parseInt(point.x);
  let pointY = parseInt(point.y);
  left = parseInt(left, 10);
  top = parseInt(top, 10);
  pointX = parseInt(pointX, 10);
  pointY = parseInt(pointY, 10);
  return pointX <= right && pointX >= left && pointY <= bottom && pointY >= top;
}
