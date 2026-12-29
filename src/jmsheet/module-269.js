"use strict";
var i = require("./module-657.js"), r = require("./module-69.js"), a = require("./module-108.js"), o = require("./module-658.js");
module.exports = Object.setPrototypeOf || ("__proto__" in {} ? function() {
    var t, e = !1, n = {};
    try {
        (t = i(Object.prototype, "__proto__", "set"))(n, []);
        e = n instanceof Array;
    } catch (t) {}
    return function(n, i) {
        return a(n), o(i), r(n) ? (e ? t(n, i) : n.__proto__ = i, n) : n;
    };
}() : void 0);
