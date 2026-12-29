// Native validation collection; errors are updated by validate, not reset on setData.
import Validator from './validator.js';
import Validation from './validation.js';

export class Validations {
  constructor() {
    this._ = [];
    this.errors = new Map();
  }

  getError(ri, ci) {
    return this.errors.get(`${ri}_${ci}`);
  }

  validate(ri, ci, text) {
    const validation = this.get(ri, ci);
    const key = `${ri}_${ci}`;
    if (validation !== null) {
      const [passed, message] = validation.validator.validate(text);
      if (passed) this.errors.delete(key);
      else this.errors.set(key, message);
    } else {
      this.errors.delete(key);
    }
    return true;
  }

  add(mode, ref, data) {
    const { type, required, value, operator } = data;
    const validator = new Validator(type, required, value, operator);
    const existing = this.getByValidator(validator);
    if (existing !== null) {
      existing.addRef(ref);
    } else {
      this._.push(new Validation(mode, [ref], validator));
    }
  }

  getByValidator(validator) {
    for (let i = 0; i < this._.length; i += 1) {
      const validation = this._[i];
      if (validation.validator.equals(validator)) return validation;
    }
    return null;
  }

  get(ri, ci) {
    for (let i = 0; i < this._.length; i += 1) {
      const validation = this._[i];
      if (validation.includes(ri, ci)) return validation;
    }
    return null;
  }

  remove(range) {
    this.each((validation) => validation.remove(range));
  }

  each(callback) {
    this._.forEach((validation) => callback(validation));
  }

  getData() {
    return this._.filter((validation) => validation.refs.length > 0)
      .map((validation) => validation.getData());
  }

  setData(data) {
    this._ = data.map((validation) => Validation.valueOf(validation));
  }
}

export default Validations;
