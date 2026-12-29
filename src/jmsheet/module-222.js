"use strict";
var i = require("./module-143.js"), r = Math.max, a = Math.min;
module.exports = function(t, e) {
    var n = i(t);
    return n < 0 ? r(n + e, 0) : a(n, e);
};
