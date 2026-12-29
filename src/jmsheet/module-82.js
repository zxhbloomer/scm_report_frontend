// Compatibility bridge: legacy raw consumers still request exports.a.
const helper = require("../core/helper.js");

exports.a = helper.default;
