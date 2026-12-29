"use strict";
var i = require("./module-27.js"), r = require("./module-71.js"), a = require("./module-91.js"), o = require("./module-409.js"), s = require("./module-67.js"), l = require("./module-410.js"), c = require("./module-192.js"), u = require("./module-269.js"), A = require("./module-125.js"), h = require("./module-123.js"), d = require("./module-124.js"), f = require("./module-64.js"), p = require("./module-191.js"), g = require("./module-411.js"), v = o.PROPER, m = o.CONFIGURABLE, y = g.IteratorPrototype, w = g.BUGGY_SAFARI_ITERATORS, b = f("iterator"), x = "keys", B = "values", C = "entries", _ = function() {
    return this;
};
module.exports = function(t, e, n, o, f, g, S) {
    l(n, e, o);
    var k, I, L, M = function(t) {
        if (t === f && O) return O;
        if (!w && t && t in F) return F[t];
        switch(t){
            case x:
            case B:
            case C:
                return function() {
                    return new n(this, t);
                };
        }
        return function() {
            return new n(this);
        };
    }, T = e + " Iterator", D = !1, F = t.prototype, E = F[b] || F["@@iterator"] || f && F[f], O = !w && E || M(f), P = "Array" === e && F.entries || E;
    if (P && (k = c(P.call(new t))) !== Object.prototype && k.next && (a || c(k) === y || (u ? u(k, y) : s(k[b]) || d(k, b, _)), A(k, T, !0, !0), a && (p[T] = _)), v && f === B && E && E.name !== B && (!a && m ? h(F, "name", B) : (D = !0, O = function() {
        return r(E, this);
    })), f) if (I = {
        values: M(B),
        keys: g ? O : M(x),
        entries: M(C)
    }, S) for(L in I)(w || D || !(L in F)) && d(F, L, I[L]);
    else i({
        target: e,
        proto: !0,
        forced: w || D
    }, I);
    return a && !S || F[b] === O || d(F, b, O, {
        name: f
    }), p[e] = O, I;
};
