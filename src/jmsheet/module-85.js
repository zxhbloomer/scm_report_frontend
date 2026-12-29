"use strict";
var i = require("./module-67.js"), r = require("./module-162.js"), a = TypeError;
module.exports = function(t) {
    if (i(t)) return t;
    throw new a(r(t) + " is not a function");
};
