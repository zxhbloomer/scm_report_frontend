// Native port of the compiled fork column layout; zero/false widths fall back.
function rangeSum(min, max, callback) {
  let total = 0;
  for (let i = min; i < max; i += 1) total += callback(i);
  return total;
}

export class Col {
  constructor({ len, width, indexWidth, minWidth, minColResizerHeight }) {
    this._ = {};
    this.len = len;
    this.width = width;
    this.indexWidth = indexWidth;
    this.minWidth = minWidth;
    this.minColResizerHeight = minColResizerHeight;
  }

  setData(data) {
    if (data.len) {
      this.len = data.len;
      delete data.len;
    }
    this._ = data;
  }

  getData() {
    return Object.assign({ len: this.len }, this._);
  }

  getWidth(ci) {
    const col = this._[ci];
    return col && col.width ? col.width : this.width;
  }

  getOrNew(ci) {
    this._[ci] = this._[ci] || {};
    return this._[ci];
  }

  setWidth(ci, width) {
    this.getOrNew(ci).width = width;
  }

  setStyle(ci, style) {
    this.getOrNew(ci).style = style;
  }

  sumWidth(min, max) {
    return rangeSum(min, max, (index) => this.getWidth(index));
  }

  totalWidth() {
    return this.sumWidth(0, this.len);
  }
}

export default Col;
