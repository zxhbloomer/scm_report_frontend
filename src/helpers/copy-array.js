// Native replacement for raw module-308: copy length slots into the supplied array or a new one.
function copyArray(source, target) {
  let index = -1;
  const length = source.length;
  if (!target) target = Array(length);
  while (++index < length) target[index] = source[index];
  return target;
}

export { copyArray };
export default copyArray;
