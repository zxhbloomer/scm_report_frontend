"use strict";
var i = require("./module-263.js"), r = require("./module-162.js"), a = TypeError;
module.exports = function(t) {
    if (i(t)) return t;
    throw new a(r(t) + " is not a constructor");
};
