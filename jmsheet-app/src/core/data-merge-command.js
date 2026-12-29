// Native merge commands. Explicit data receiver preserves the frozen data-layer behavior.
export function canUnmerge(data) {
  const range = data.selector.range;
  const sri = range.sri;
  const sci = range.sci;
  const eri = range.eri;
  const eci = range.eci;
  const cell = data.getCell(sri, sci);
  if (cell && cell.merge) {
    const [rowSpan, colSpan] = cell.merge;
    if (sri + rowSpan === eri && sci + colSpan === eci) return true;
  }
  return false;
}

export function merge(data) {
  const self = data;
  const selector = data.selector;
  const rows = data.rows;
  if (!data.isSignleSelected()) {
    const size = selector.size();
    const [rowCount, colCount] = size;
    if (rowCount > 1 || colCount > 1) {
      const initialRange = selector.range;
      const sri = initialRange.sri;
      const sci = initialRange.sci;
      const eri = initialRange.eri;
      data.changeData(function () {
        const cell = rows.getCellOrNew(sri, sci);
        cell.merge = [rowCount - 1, colCount - 1];
        self.merges.add(selector.range);
        cell.height = self.rows.sumHeight(sri, parseInt(eri) + 1);
        self.rows.deleteCells(selector.range);
        self.rows.setCell(sri, sci, cell);
      });
    }
  }
}

export function unmerge(data) {
  const self = data;
  const selector = data.selector;
  if (data.isSignleSelected()) {
    const range = selector.range;
    const sri = range.sri;
    const sci = range.sci;
    data.changeData(function () {
      self.rows.deleteCell(sri, sci, "merge");
      self.merges.deleteWithin(selector.range);
    });
  }
}

export function clearMerge(data) {
  const rows = data.rows;
  const merges = data.merges;
  return new Promise(function (resolve) {
    const cleared = [];
    const rowData = rows.getData();
    merges.forEach(function (item) {
      const sci = item.sci;
      const sri = item.sri;
      const eci = item.eci;
      let valid = true;
      const span = [item.eri - sri, eci - sci].toString();
      const row = rowData[sri];
      if (row && row.cells) {
        const cell = row.cells[sci];
        if (cell && cell.merge && cell.merge.toString() == span) valid = false;
      }
      if (true === valid) {
        cleared.push(item.toString());
        merges.deleteWithin(item);
      }
    });
    resolve(cleared);
  });
}
