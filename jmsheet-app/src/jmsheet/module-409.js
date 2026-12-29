"use strict";
var i = require("./module-68.js"), r = require("./module-73.js"), a = Function.prototype, o = i && Object.getOwnPropertyDescriptor, s = r(a, "name"), l = s && "something" === (function() {}).name, c = s && (!i || i && o(a, "name").configurable);
module.exports = {
    EXISTS: s,
    PROPER: l,
    CONFIGURABLE: c
};
