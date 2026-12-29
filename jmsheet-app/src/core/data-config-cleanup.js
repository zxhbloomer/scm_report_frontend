import getSpliceMethod from "../jmsheet/module-36.js";

// Native Be configuration cleanup; the in-place splice loop intentionally retains legacy behavior.
export function deleteConfig(data) {
  const range = data.selector.range;
  function removeEntry(entry) {
    for (let ri = entry.sri, ci = entry.sci, eri = entry.eri, eci = entry.eci, row = ri; row <= eri; row += 1) {
      for (let col = ci; col <= eci; col += 1) {
        this.rows.deleteCell(row, col, "configAndFormat", this);
      }
    }
    this.merges.deleteWithin(entry);
  }
  function scan(list) {
    for (let i = 0, limit = list.length; i < limit; i++) {
      const entry = list[i];
      if (range.sri <= entry.sri && range.eri >= entry.eri && range.sci <= entry.sci && range.eci >= entry.eci) {
        i--;
        limit--;
        getSpliceMethod(list).call(list, i, 1);
      } else if (range.eri < entry.sri || range.sci > entry.eci || range.sri > entry.eri || range.eci < entry.sci) {
        // Disjoint entries stay in place.
      } else {
        i--;
        limit--;
        getSpliceMethod(list).call(list, i, 1);
        removeEntry.call(data, entry);
      }
    }
  }
  scan.call(data, data.fixedPrintHeadRows);
  scan.call(data, data.fixedPrintTailRows);
  scan.call(data, data.loopBlockList);
  scan.call(data, data.zonedEditionList);
  scan.call(data, data.hiddenCells);
}
