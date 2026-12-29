// Native range-based validation entry.
import CellRange from './cell-range.js';
import Validator from './validator.js';

export class Validation {
  constructor(mode, refs, validator) {
    this.refs = refs;
    this.mode = mode;
    this.validator = validator;
  }

  includes(ri, ci) {
    for (let i = 0; i < this.refs.length; i += 1) {
      const cellRange = CellRange.valueOf(this.refs[i]);
      if (cellRange.includes(ri, ci)) return true;
    }
    return false;
  }

  addRef(ref) {
    this.remove(CellRange.valueOf(ref));
    this.refs.push(ref);
  }

  remove(cellRange) {
    const nextRefs = [];
    this.refs.forEach((ref) => {
      const range = CellRange.valueOf(ref);
      if (range.intersects(cellRange)) {
        const diff = range.difference(cellRange);
        diff.forEach((cellRangeItem) => nextRefs.push(cellRangeItem.toString()));
      } else {
        nextRefs.push(ref);
      }
    });
    this.refs = nextRefs;
  }

  getData() {
    const { refs, mode, validator } = this;
    const { type, required, operator, value } = validator;
    return { refs, mode, type, required, operator, value };
  }

  static valueOf({ refs, mode, type, required, operator, value }) {
    return new Validation(mode, refs, new Validator(type, required, value, operator));
  }
}

export default Validation;
