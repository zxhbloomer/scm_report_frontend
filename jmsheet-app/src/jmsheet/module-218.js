"use strict";
var i = require("./module-78.js"), r = require("./module-67.js"), a = require("./module-57.js"), o = require("./module-392.js"), s = Object;
module.exports = o ? function(t) {
    return "symbol" == typeof t;
} : function(t) {
    var e = i("Symbol");
    return r(e) && a(e.prototype, s(t));
};
