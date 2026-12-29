// Native port of the entry-level AutoFilter. Keep the compiled fork contract.
import Filter from './filter.js';
import Sort from './sort.js';
import CellRange from './cell-range.js';

export class AutoFilter {
  constructor() {
    this.ref = null;
    this.filters = [];
    this.sort = null;
  }

  setData(data) {
    const { ref, filters, sort } = data;
    if (ref !== null && ref !== undefined) {
      this.ref = ref;
      // The raw bundle writes this.fitlers while readers use this.filters.
      this.fitlers = filters.map((it) => new Filter(it.ci, it.operator, it.value));
      if (sort) this.sort = new Sort(sort.ci, sort.order);
    }
  }

  getData() {
    if (this.active()) {
      const { ref, filters, sort } = this;
      return {
        ref,
        filters: filters.map((it) => it.getData()),
        sort,
      };
    }
    return {};
  }

  addFilter(ci, operator, value) {
    const filter = this.getFilter(ci);
    if (filter === null || filter === undefined) this.filters.push(new Filter(ci, operator, value));
    else filter.set(operator, value);
  }

  setSort(ci, order) {
    this.sort = order ? new Sort(ci, order) : null;
  }

  includes(ri, ci) {
    return !!this.active() && this.hrange().includes(ri, ci);
  }

  getSort(ci) {
    const sort = this.sort;
    return sort && sort.ci === ci ? sort : null;
  }

  getFilter(ci) {
    const { filters } = this;
    for (let i = 0; i < filters.length; i += 1) {
      if (filters[i].ci === ci) return filters[i];
    }
    return null;
  }

  filteredRows(dataAt) {
    const rset = new Set();
    const fset = new Set();
    if (this.active()) {
      const { sri, eri } = this.range();
      const { filters } = this;
      for (let ri = sri + 1; ri <= eri; ri += 1) {
        for (let fi = 0; fi < filters.length; fi += 1) {
          const filter = filters[fi];
          const cell = dataAt(ri, filter.ci);
          const text = cell ? cell.text : "";
          if (!filter.includes(text)) {
            rset.add(ri);
            break;
          }
          fset.add(ri);
        }
      }
    }
    return { rset, fset };
  }

  items(ci, dataAt) {
    const counts = {};
    if (this.active()) {
      const { sri, eri } = this.range();
      for (let ri = sri + 1; ri <= eri; ri += 1) {
        const cell = dataAt(ri, ci);
        if (cell === null || /^\s*$/.test(cell.text)) counts[""] = (counts[""] || 0) + 1;
        else {
          const text = cell.text;
          const count = (counts[text] || 0) + 1;
          counts[text] = count;
        }
      }
    }
    return counts;
  }

  range() { return CellRange.valueOf(this.ref); }

  hrange() {
    const range = this.range();
    range.eri = range.sri;
    return range;
  }

  clear() {
    this.ref = null;
    this.filters = [];
    this.sort = null;
  }

  active() { return this.ref !== null; }
}

export default AutoFilter;
