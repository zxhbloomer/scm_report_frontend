"use strict";
var i = require("./module-71.js"), r = require("./module-85.js"), a = require("./module-89.js"), o = require("./module-162.js"), s = require("./module-224.js"), l = TypeError;
module.exports = function(t, e) {
    var n = arguments.length < 2 ? s(t) : e;
    if (r(n)) return a(i(n, t));
    throw new l(o(t) + " is not iterable");
};
