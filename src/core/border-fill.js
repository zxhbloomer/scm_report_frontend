// Prepares blank cells inside the active selection so border rendering covers the full range.
export default function fillBorderBlanks() {
  const { selector, rows, merges } = this;
  selector.range.each((row, col) => {
    const cell = rows.getCell(row, col);
    if (!cell) return;
    let coveredByMerge = false;
    merges.forEach((merge) => {
      const { sri, sci, eri, eci } = merge;
      if (row === sri && col === sci) coveredByMerge = false;
      else if (row >= sri && row <= eri && col >= sci && col <= eci) coveredByMerge = true;
    });
    if (!coveredByMerge && !cell.text) this.setCellText(row, col, ' ', 'input');
  });
}
