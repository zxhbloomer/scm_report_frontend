import getIndexOf from "../jmsheet/module-22.js";
import { CellRange } from "./cell-range.js";

// Native Be layer placement and print-viewport range restored from the frozen fork.
export function handleLayerVirtualCellRange(data, layers, snapshot) {
  const cols = data.cols;
  const rows = snapshot.rows;
  for (const layer of layers) {
    const layerId = layer.layer_id;
    const row = layer.row;
    const col = layer.col;
    const widthText = layer.width + "";
    const width = getIndexOf(widthText).call(widthText, "px") > 0
      ? Number(layer.width.replace("px", ""))
      : Number(layer.width);
    const frameCols = [];
    for (let covered = 0, nextCol = col; covered <= width;) {
      frameCols.push(nextCol);
      covered = cols.sumWidth(col, ++nextCol);
    }
    const pairs = [];
    const rowRecord = rows[row];
    let cells;
    if (rowRecord) cells = rows[row].cells;
    else {
      rows[row] = { cells: {} };
      cells = {};
    }
    for (let m = 0; m < frameCols.length; m++) {
      const frameCol = frameCols[m];
      pairs.push([row, frameCol]);
      const cell = cells[frameCol];
      if (cell) cell.virtual = layerId;
      else cells[frameCol] = { text: " ", virtual: layerId };
    }
    layer.virtualCellRange = pairs;
    rows[row].cells = cells;
  }
}

export function viewPrintPaperRange(data, widthLimit) {
  const scroll = data.scroll;
  const rows = data.rows;
  const cols = data.cols;
  const freeze = data.freeze;
  const exceptRowSet = data.exceptRowSet;
  let sri = scroll.ri;
  let sci = scroll.ci;
  if (sri <= 0) sri = freeze[0];
  if (sci <= 0) sci = freeze[1];
  let width = 0;
  let height = 0;
  const sizes = [rows.len, cols.len];
  let eri = sizes[0];
  let eci = sizes[1];
  for (let row = sri; row < rows.len; row += 1) {
    if (!exceptRowSet.has(row)) height += rows.getHeight(row);
    if (!exceptRowSet.has(row)) eri = row;
  }
  for (let col = sci; col < cols.len && !((width += cols.getWidth(col)) > widthLimit); col += 1) eci = col;
  return new CellRange(sri, sci, eri, eci, width, height);
}
