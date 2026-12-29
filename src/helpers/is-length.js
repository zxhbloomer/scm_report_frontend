// Native replacement for raw module-313: valid array-like lengths in [0, MAX_SAFE_INTEGER].
function isLength(value) {
  return typeof value === 'number' && value > -1 && value % 1 === 0 && value <= 9007199254740991;
}

export { isLength };
export default isLength;
