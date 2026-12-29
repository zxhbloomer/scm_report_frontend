// Native replacement for raw module-311: compose two unary calls without argument validation.
function compose(outer, inner) {
  return function (value) {
    return outer(inner(value));
  };
}

export { compose };
export default compose;
