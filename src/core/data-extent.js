// 原生数据范围与尺寸度量：保留旧入口的读取顺序、转换及异常行为。
import objectSpread from "../helpers/object-spread.js";
import { maxValue } from "./app-utils.js";
import { CellRange } from "./cell-range.js";

export function getRealDataCellRange(data) {
  let sri = 99;
  let sci = 99;
  let eri = -1;
  let eci = -1;
  const rows = data.rows.getData();
  if (rows) {
    const rowKeys = Object.keys(rows);
    const rowNumbers = [];
    for (let index = 0; index < rowKeys.length; index += 1) {
      const row = parseInt(rowKeys[index]);
      if (Number.isInteger(row) && !(row < 0)) rowNumbers.push(row);
    }
    eri = Math.max.apply(Math, rowNumbers);
    sri = Math.min.apply(Math, rowNumbers);
    for (const key of rowKeys) {
      const cells = rows[key] && rows[key].cells;
      if (cells) {
        const colKeys = Object.keys(cells);
        const colNumbers = [];
        for (let index = 0; index < colKeys.length; index += 1) {
          const col = parseInt(colKeys[index]);
          if (Number.isInteger(col) && !(col < 0)) colNumbers.push(col);
        }
        const max = Math.max.apply(Math, colNumbers);
        if (eci < max) eci = max;
        const min = Math.min.apply(Math, colNumbers);
        if (sci > min) sci = min;
      }
    }
  }
  console.log({ sri, sci, eri, eci, width: 0, height: 0 });
  return new CellRange(sri, sci, eri, eci, 0, 0);
}

export function getDataBeginLineHeight(data) {
  const exceptRowSet = data.exceptRowSet;
  const rows = data.rows;
  const rowData = rows.getData();
  let beginRow = 0;
  if (rows) {
    const rowKeys = Object.keys(rowData);
    const rowNumbers = [];
    for (let index = 0; index < rowKeys.length; index += 1) {
      const row = parseInt(rowKeys[index]);
      if (Number.isInteger(row) && row >= 0) rowNumbers.push(row);
    }
    beginRow = rowNumbers.length === 0 ? 0 : Math.min.apply(Math, rowNumbers);
  }
  let height = rows.sumHeight(0, beginRow, exceptRowSet);
  if (0 == beginRow) height = 0;
  return height;
}

export function getDataWidth(data) {
  let width = 0;
  let maxCol = 0;
  let noPadding = false;
  let columns = [];
  const copiedRows = objectSpread({}, data.getData().rows);
  delete copiedRows.len;
  let maxRow = 0;
  const rowKeys = Object.keys(copiedRows);
  rowKeys.forEach((rowKey) => {
    const copiedCells = objectSpread({}, copiedRows[rowKey].cells);
    for (const colKey in copiedCells) {
      const text = copiedCells[colKey].text;
      const style = copiedCells[colKey].style;
      const unstyled = !style && 0 != style;
      if (!text && unstyled) {
        delete copiedCells[colKey];
      } else if (0 == String.prototype.trim.call(text + "").length && !copiedCells[colKey].virtual && unstyled) {
        delete copiedCells[colKey];
      } else {
        if (("0" == colKey || 0 == colKey) && (text || 0 == text) && String.prototype.trim.call(text + "").length > 0) noPadding = true;
        if (copiedCells[colKey].merge) {
          copiedCells[copiedCells[colKey].merge[1] + parseInt(colKey)] = { text: " ", virtual: -1 };
        }
      }
    }
    if (copiedCells) columns = Array.prototype.concat.apply(columns, Array.from(Object.keys(copiedCells)));
    const row = parseInt(rowKey);
    if (row && row > maxRow) maxRow = row;
  });
  if (columns) {
    const defaultWidth = data.settings.col.width;
    const lastCol = maxValue(columns);
    maxCol = lastCol;
    const cols = data.getData().cols;
    let total = 0;
    for (let col = 0; col <= lastCol; col += 1) total += cols[col] ? cols[col].width : defaultWidth;
    width = total;
  }
  return { width, noPadding, maxCol, maxRow };
}

export function getDataRect(data) {
  const copiedRows = objectSpread({}, data.getData().rows);
  delete copiedRows.len;
  let rowNumbers = Object.keys(copiedRows);
  rowNumbers = rowNumbers.filter((key) => "len" != key).map((key) => Number(key));
  if (!rowNumbers || rowNumbers.length === 0) return false;
  let eri = Math.max.apply(Math, Array.from(rowNumbers));
  let eci = data.getMaxCellIndex(copiedRows);
  const exceptRowSet = data.exceptRowSet;
  const rows = data.rows;
  data.cols;
  try {
    const merge = copiedRows[eri].cells[eci].merge;
    if (merge) {
      eri += merge[0];
      eci += merge[1];
    }
  } catch (error) {}
  const height = rows.sumHeight(0, eri + 1, exceptRowSet);
  let width = 0;
  let columns = [];
  const rowKeys = Object.keys(copiedRows);
  rowKeys.forEach((rowKey) => {
    const copiedCells = objectSpread({}, copiedRows[rowKey].cells);
    for (const colKey in copiedCells) if (!copiedCells[colKey].text) delete copiedCells[colKey];
    if (copiedCells) columns = Array.prototype.concat.apply(columns, Array.from(Object.keys(copiedCells)));
  });
  if (columns) {
    const defaultWidth = data.settings.col.width;
    const lastCol = maxValue(columns);
    const cols = data.getData().cols;
    let total = 0;
    for (let col = 0; col <= lastCol; col += 1) total += cols[col] ? cols[col].width : defaultWidth;
    width = total;
  }
  return new CellRange(0, 0, eri, eci, width, height);
}
