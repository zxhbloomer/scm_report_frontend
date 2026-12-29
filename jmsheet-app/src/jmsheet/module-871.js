"use strict";
var i = require("./module-142.js"), r = require("./module-92.js"), a = require("./module-261.js"), o = require("./module-122.js"), s = function(t, e, n, l, c, u, A, h) {
    for(var d, f, p = c, g = 0, v = !!A && o(A, h); g < l;)g in n && (d = v ? v(n[g], g, e) : n[g], u > 0 && i(d) ? (f = r(d), p = s(t, e, d, f, p, u - 1) - 1) : (a(p + 1), t[p] = d), p++), g++;
    return p;
};
module.exports = s;
