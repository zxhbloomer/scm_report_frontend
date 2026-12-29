// Compatibility bridge: the SVG/component context is a native registry now.
const context = require("../config/component-context.js");
module.exports = context.default || context;
