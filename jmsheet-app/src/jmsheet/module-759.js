"use strict";
var i = require("./module-60.js"), r = require("./module-48.js"), a = require("./module-53.js"), o = require("./module-87.js"), s = require("./module-341.js").trim, l = require("./module-272.js"), c = i.parseInt, u = i.Symbol, A = u && u.iterator, h = /^[+-]?0x/i, d = a(h.exec), f = 8 !== c(l + "08") || 22 !== c(l + "0x16") || A && !r(function() {
    c(Object(A));
});
module.exports = f ? function(t, e) {
    var n = s(o(t));
    return c(n, e >>> 0 || (d(h, n) ? 16 : 10));
} : c;
