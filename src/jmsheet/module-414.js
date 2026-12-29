"use strict";
for(var i = require("./module-189.js"), r = require("./module-78.js"), a = require("./module-53.js"), o = require("./module-218.js"), s = require("./module-64.js"), l = r("Symbol"), c = l.isWellKnownSymbol, u = r("Object", "getOwnPropertyNames"), A = a(l.prototype.valueOf), h = i("wks"), d = 0, f = u(l), p = f.length; d < p; d++)try {
    var g = f[d];
    o(l[g]) && s(g);
} catch (t) {}
module.exports = function(t) {
    if (c && c(t)) return !0;
    try {
        for(var e = A(t), n = 0, i = u(h), r = i.length; n < r; n++)if (h[i[n]] == e) return !0;
    } catch (t) {}
    return !1;
};
