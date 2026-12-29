// Native validator with the compiled fork rules, including its message lookups.
import { translate } from './i18n.js';

const RULES = {
  phone: /^[1-9]\d{10}$/,
  email: /w+([-+.]w+)*@w+([-.]w+)*.w+([-.]w+)*/,
};

function arrayEquals(left, right) {
  if (left.length !== right.length) return false;
  for (let i = 0; i < left.length; i += 1) {
    if (left[i] !== right[i]) return false;
  }
  return true;
}

function makeResult(success, key, ...args) {
  let message = '';
  if (!success) {
    message = translate('validation.' + key, ...args);
  }
  return [success, message];
}

export class Validator {
  constructor(type, required, value, operator) {
    this.required = required;
    this.value = value;
    this.type = type;
    this.operator = operator;
    this.message = '';
  }

  parseValue(value) {
    if (this.type === 'date') return new Date(value);
    if (this.type === 'number') return Number(value);
    return value;
  }

  equals(other) {
    let equal = this.type === other.type
      && this.required === other.required
      && this.operator === other.operator;
    if (equal) {
      equal = Array.isArray(this.value)
        ? arrayEquals(this.value, other.value)
        : this.value === other.value;
    }
    return equal;
  }

  values() {
    return this.value.split(',');
  }

  validate(input) {
    const { required, operator, type } = this;
    if (required && /^\s*$/.test(input)) return makeResult(false, 'required');
    if (/^\s*$/.test(input)) return [true];
    if (RULES[type] && !RULES[type].test(input)) return makeResult(false, 'notMatch');
    if (type === 'list') return makeResult(this.values().includes(input), 'notIn');
    if (operator) {
      const parsed = this.parseValue(input);
      const [lower, upper] = this.value;
      if (operator === 'be') {
        return makeResult(parsed >= this.parseValue(lower) && parsed <= this.parseValue(upper), 'between', lower, upper);
      }
      if (operator === 'nbe') {
        return makeResult(parsed < this.parseValue(lower) || parsed > this.parseValue(upper), 'notBetween', lower, upper);
      }
      if (operator === 'eq') return makeResult(parsed === this.parseValue(this.value), 'equal', this.value);
      if (operator === 'neq') return makeResult(parsed !== this.parseValue(this.value), 'notEqual', this.value);
      if (operator === 'lt') return makeResult(parsed < this.parseValue(this.value), 'lessThan', this.value);
      if (operator === 'lte') return makeResult(parsed <= this.parseValue(this.value), 'lessThanEqual', this.value);
      if (operator === 'gt') return makeResult(parsed > this.parseValue(this.value), 'greaterThan', this.value);
      if (operator === 'gte') return makeResult(parsed >= this.parseValue(this.value), 'greaterThanEqual', this.value);
    }
    return [true];
  }
}

export default Validator;
