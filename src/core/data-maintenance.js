// Native reconstruction of six frozen production Be maintenance helpers.
// Explicit data receiver; preserve old loose checks, dynamic collaborators and deletion order.
import stringify from "../jmsheet/module-43.js";
import toArray from "../jmsheet/module-16.js";
import nativeParseInt from "../jmsheet/module-8.js";

export function getDbCodeByText(_data, text) {
  return text.replace("#", "").replace("{", "").replace("}", "").split(".");
}

export function setAllRange(data, range) {
  data.allRange = range;
}

export function removeCell(data, row, col) {
  console.log("removeCell:" + row + "," + col);
  data.rows.deleteCell(row, col);
}

export function clearUndefinedRow(data) {
  data.rows.each(function (key, row) {
    0 === key || "0" === key || (!key || "undefined" == key || nativeParseInt(key) < 0 || "{}" == stringify(row) || !row.cells || "{}" == stringify(row.cells)) && null === (row == null ? void 0 : row.height) && data.rows.deleteRow(key);
  });
}

export function setFixedPrintRows(data, flag, rows) {
  data.clearFixedPrintRows(flag);
  if (true === flag) {
    data.fixedPrintHeadRows = toArray(rows);
  } else {
    data.fixedPrintTailRows = toArray(rows);
  }
}

export function clearFixedPrintRows(data, flag) {
  const entries = true === flag ? data.fixedPrintHeadRows : data.fixedPrintTailRows;
  if (entries.length > 0) {
    const first = entries[0];
    const rowStart = first.sri;
    const rowEnd = first.eri;
    for (let row = rowStart; row <= rowEnd; row++) {
      const record = data.rows.get(row);
      if (record && record.cells) {
        data.rows.eachCells(row, function (_col, cell) {
          true === flag ? cell && cell.fixedHead && delete cell.fixedHead : cell && cell.fixedTail && delete cell.fixedTail;
        });
      }
    }
    if (true === flag) {
      data.fixedPrintHeadRows = [];
    } else {
      data.fixedPrintTailRows = [];
    }
  }
}
