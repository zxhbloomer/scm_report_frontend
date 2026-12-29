"use strict";
var i = require("./module-659.js"), r = String, a = TypeError;
module.exports = function(t) {
    if (i(t)) return t;
    throw new a("Can't set " + r(t) + " as a prototype");
};
