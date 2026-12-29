// Native replacement for raw module-314; retains the original type checks and coercion order.
const integerIndex = /^(?:0|[1-9]\d*)$/;
const MAX_SAFE_INTEGER = 9007199254740991;

function isIndex(value, upperBound) {
  const type = typeof value;
  if (upperBound == null) upperBound = MAX_SAFE_INTEGER;
  return !!(upperBound) && (type === 'number' || (type !== 'symbol' && integerIndex.test(value))) && value > -1 && value % 1 == 0 && value < upperBound;
}

export { isIndex };
export default isIndex;
