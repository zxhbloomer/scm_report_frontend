export class FormulaCache {
  constructor() {
    this.map = {};
  }

  put(key, value) {
    this.map[key] = value;
  }

  get(key) {
    return this.map[key] || '';
  }

  hasKey(key) {
    return Object.keys(this.map).indexOf(key) >= 0;
  }

  clear() {
    this.map = {};
  }
}

const formulaCache = new FormulaCache();

export default formulaCache;
