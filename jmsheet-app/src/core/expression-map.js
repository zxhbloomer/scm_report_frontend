// 表达式到结果的映射；保留可枚举普通对象作为 getMap 的返回值。
export class ExpressionMap {
  constructor(keys) { this.init(keys); }
  reset() { this.map = {}; }
  init(keys) {
    this.map = {};
    if (keys && keys.length > 0) {
      for (const key of keys) this.map[key] = '';
    }
  }
  add(key) { this.map[key] = ''; }
  getAllKey() { return Object.keys(this.map); }
  getExpValue(key) { return this.map[key]; }
  getMap() { return this.map; }
  removeExp(key) { delete this.map[key]; }
  setAllValue(values) {
    const keys = Object.keys(values);
    keys.forEach((key) => { this.map[key] = values[key]; });
  }
}

export default ExpressionMap;
