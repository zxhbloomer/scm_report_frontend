// Native port of decompiled module-82. Preserve the fork-visible data utility behavior.
function keysOf(value) {
  return Object.keys(value);
}

function mergeInto(target, source) {
  keysOf(source).forEach(key => {
    const value = source[key];
    if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
      target[key] = value;
    } else if (typeof value !== 'function' && !Array.isArray(value) && value instanceof Object) {
      target[key] = target[key] || {};
      mergeInto(target[key], value);
    } else {
      target[key] = value;
    }
  });
}

export function cloneDeep(value) {
  return JSON.parse(JSON.stringify(value));
}

export function merge(...args) {
  const target = {};
  for (let i = 0; i < args.length; i += 1) mergeInto(target, args[i]);
  return target;
}

export function equals(left, right) {
  const keys = keysOf(left);
  if (keys.length !== keysOf(right).length) return false;
  for (let i = 0; i < keys.length; i += 1) {
    const key = keys[i];
    const a = left[key];
    const b = right[key];
    if (b === undefined) return false;
    if (typeof a === 'string' || typeof a === 'number' || typeof a === 'boolean') {
      if (a !== b) return false;
    } else if (Array.isArray(a)) {
      if (a.length !== b.length) return false;
      for (let j = 0; j < a.length; j += 1) {
        if (!equals(a[j], b[j])) return false;
      }
    } else if (typeof a !== 'function' && !Array.isArray(a) && a instanceof Object && !equals(a, b)) {
      return false;
    }
  }
  return true;
}

export function arrayEquals(left, right) {
  if (left.length !== right.length) return false;
  for (let i = 0; i < left.length; i += 1) {
    if (left[i] !== right[i]) return false;
  }
  return true;
}

export function sum(data, iteratee = value => value) {
  let total = 0;
  let count = 0;
  keysOf(data).forEach(key => {
    total += iteratee(data[key], key);
    count += 1;
  });
  return [total, count];
}

export function rangeEach(min, max, iteratee) {
  for (let i = min; i < max; i += 1) iteratee(i);
}

export function rangeSum(min, max, iteratee) {
  let total = 0;
  for (let i = min; i < max; i += 1) total += iteratee(i);
  return total;
}

export function rangeReduceIf(min, max, initialSum, initialValue, maxSum, iteratee) {
  let sumValue = initialSum;
  let value = initialValue;
  let i = min;
  for (; i < max && !(sumValue > maxSum); i += 1) {
    value = iteratee(i);
    sumValue += value;
  }
  return [i, sumValue - value, value];
}

export function deleteProperty(target, key) {
  const value = target[`${key}`];
  delete target[`${key}`];
  return value;
}

const helper = {
  cloneDeep,
  merge,
  equals,
  arrayEquals,
  sum,
  rangeEach,
  rangeSum,
  rangeReduceIf,
  deleteProperty,
};

export default helper;