// Fork Selector: unlike upstream it tracks a timestamp for the selected cell.
import CellRange from './cell-range.js';

export class Selector {
  constructor() {
    this.range = new CellRange(0, 0, 0, 0);
    this.ri = 0;
    this.ci = 0;
    this.timestamp = 0;
  }

  multiple() {
    return this.range.multiple();
  }

  setIndexes(ri, ci) {
    this.ri = ri;
    this.ci = ci;
    this.timestamp = +new Date();
  }

  size() {
    return this.range.size();
  }
}

export default Selector;
