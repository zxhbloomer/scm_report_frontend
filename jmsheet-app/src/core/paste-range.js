// Transfers cells and restores any merged ranges created by copied merge metadata.
import CellRange from './cell-range.js';

export default function pasteRange(sourceRange, targetRange, mode, includeFormula = false) {
  const { rows, merges } = this;
  if (mode === 'all' || mode === 'format') {
    rows.deleteCells(targetRange, mode);
    merges.deleteWithin(targetRange);
  }
  rows.copyPaste(sourceRange, targetRange, mode, includeFormula, (ri, ci, cell) => {
    if (cell && cell.merge) {
      const [rowSpan, colSpan] = cell.merge;
      if (rowSpan <= 0 && colSpan <= 0) return;
      merges.add(new CellRange(ri, ci, ri + rowSpan, ci + colSpan));
    }
  });
}
