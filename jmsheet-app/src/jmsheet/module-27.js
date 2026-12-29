"use strict";
var i = require("./module-60.js"), r = require("./module-139.js"), a = require("./module-217.js"), o = require("./module-67.js"), s = require("./module-140.js").f, l = require("./module-394.js"), c = require("./module-54.js"), u = require("./module-122.js"), A = require("./module-123.js"), h = require("./module-73.js");
require("./module-257.js");
var d = function(t) {
    var e = function(n, i, a) {
        if (this instanceof e) {
            switch(arguments.length){
                case 0:
                    return new t;
                case 1:
                    return new t(n);
                case 2:
                    return new t(n, i);
            }
            return new t(n, i, a);
        }
        return r(t, this, arguments);
    };
    return e.prototype = t.prototype, e;
};
module.exports = function(t, e) {
    var n, r, f, p, g, v, m, y, w, b = t.target, x = t.global, B = t.stat, C = t.proto, _ = x ? i : B ? i[b] : i[b] && i[b].prototype, S = x ? c : c[b] || A(c, b, {})[b], k = S.prototype;
    for(p in e)r = !(n = l(x ? p : b + (B ? "." : "#") + p, t.forced)) && _ && h(_, p), v = S[p], r && (m = t.dontCallGetSet ? (w = s(_, p)) && w.value : _[p]), g = r && m ? m : e[p], (n || C || typeof v != typeof g) && (y = t.bind && r ? u(g, i) : t.wrap && r ? d(g) : C && o(g) ? a(g) : g, (t.sham || g && g.sham || v && v.sham) && A(y, "sham", !0), A(S, p, y), C && (h(c, f = b + "Prototype") || A(c, f, {}), A(c[f], p, g), t.real && k && (n || !k[p]) && A(k, p, g)));
};
