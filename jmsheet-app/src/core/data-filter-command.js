// Native reconstruction of four frozen production Be filter-control methods.
// Explicit data receiver; standard helpers bind the same production wrappers as the old entry.
import createSet from "../jmsheet/module-96.js";
import createMap from "../jmsheet/module-101.js";
import getSortMethod from "../jmsheet/module-77.js";
import toArray from "../jmsheet/module-42.js";
import getForEach from "../jmsheet/module-7.js";

export function canAutofilter(data) {
  return !data.autoFilter.active();
}

export function autofilter(data) {
  const e = data.autoFilter;
  const n = data.selector;
  data.changeData(function () {
    if (e.active()) {
      e.clear();
      data.exceptRowSet = new createSet();
      data.sortedRowMap = new createMap();
      data.unsortedRowMap = new createMap();
    } else {
      e.ref = n.range.toString();
    }
  });
}

export function setAutoFilter(data, t, e, n, i) {
  const r = data.autoFilter;
  r.addFilter(t, n, i);
  r.setSort(t, e);
  data.resetAutoFilter();
}

export function resetAutoFilter(data) {
  const e = data.autoFilter;
  const n = data.rows;
  if (e.active()) {
    const i = getSortMethod(e);
    const r = e.filteredRows(function (t, e) { return n.getCell(t, e); });
    const a = r.rset;
    const o = r.fset;
    const s = toArray(o);
    const l = toArray(o);
    if (i) {
      getSortMethod(s).call(s, function (t, e) {
        return "asc" === i.order ? t - e : "desc" === i.order ? e - t : 0;
      });
    }
    data.exceptRowSet = a;
    data.sortedRowMap = new createMap();
    data.unsortedRowMap = new createMap();
    getForEach(s).call(s, function (e, n) {
      data.sortedRowMap.set(l[n], e);
      data.unsortedRowMap.set(e, l[n]);
    });
  }
}
