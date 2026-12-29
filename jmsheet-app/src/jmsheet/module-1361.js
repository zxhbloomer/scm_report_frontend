// Compatibility bridge: the SVG/component context is a native registry now.
const context = require("../config/svg-context.js");
module.exports = context.default || context;
