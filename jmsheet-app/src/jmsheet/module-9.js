const getArrayMethod = require("../helpers/array-method.js").default;

module.exports = function getMap(receiver) {
  return getArrayMethod(receiver, "map");
};
