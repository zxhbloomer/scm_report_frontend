import { CellRange } from './cell-range.js';

export function calSelectedRangeByEnd(data, t, e) {
  const selector = data.selector;
  const rows = data.rows;
  const cols = data.cols;
  const merges = data.merges;
  const range = selector.range;
  let sri = range.sri;
  let sci = range.sci;
  let eri = range.eri;
  let eci = range.eci;
  const { ri, ci } = selector;
  let endRow = t;
  let endCol = e;
  if (t < 0) endRow = rows.len - 1;
  if (e < 0) endCol = cols.len - 1;
  if (endRow > ri) {
    sri = ri;
    eri = endRow;
  } else {
    sri = endRow;
    eri = ri;
  }
  if (endCol > ci) {
    sci = ci;
    eci = endCol;
  } else {
    sci = endCol;
    eci = ci;
  }
  selector.range = merges.union(new CellRange(sri, sci, eri, eci));
  selector.range = merges.union(selector.range);
  return selector.range;
}

export function calSelectedRangeByStart(data, t, e) {
  const selector = data.selector;
  const rows = data.rows;
  const cols = data.cols;
  let range = data.merges.getFirstIncludes(t, e);
  if (range === null) {
    range = new CellRange(t, e, t, e);
    if (t === -1) {
      range.sri = 0;
      range.eri = rows.len - 1;
    }
    if (e === -1) {
      range.sci = 0;
      range.eci = cols.len - 1;
    }
  }
  selector.range = range;
  return range;
}
