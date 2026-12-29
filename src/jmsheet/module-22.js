const getArrayMethod = require("../helpers/array-method.js").default;

module.exports = function getIndexOf(receiver) {
  return getArrayMethod(receiver, "indexOf");
};
