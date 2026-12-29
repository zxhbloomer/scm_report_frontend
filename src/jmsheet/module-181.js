const getArrayMethod = require("../helpers/array-method.js").default;

module.exports = function getReduce(receiver) {
  return getArrayMethod(receiver, "reduce");
};
