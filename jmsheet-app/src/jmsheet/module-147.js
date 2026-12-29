"use strict";
var i = require("./module-122.js"), r = require("./module-71.js"), a = require("./module-89.js"), o = require("./module-162.js"), s = require("./module-421.js"), l = require("./module-92.js"), c = require("./module-57.js"), u = require("./module-336.js"), A = require("./module-224.js"), h = require("./module-271.js"), d = TypeError, f = function(t, e) {
    this.stopped = t;
    this.result = e;
}, p = f.prototype;
module.exports = function(t, e, n) {
    var g, v, m, y, w, b, x, B = n && n.that, C = !(!n || !n.AS_ENTRIES), _ = !(!n || !n.IS_RECORD), S = !(!n || !n.IS_ITERATOR), k = !(!n || !n.INTERRUPTED), I = i(e, B), L = function(t) {
        return g && h(g, "normal", t), new f(!0, t);
    }, M = function(t) {
        return C ? (a(t), k ? I(t[0], t[1], L) : I(t[0], t[1])) : k ? I(t, L) : I(t);
    };
    if (_) g = t.iterator;
    else if (S) g = t;
    else {
        if (!(v = A(t))) throw new d(o(t) + " is not iterable");
        if (s(v)) {
            for(m = 0, y = l(t); y > m; m++)if ((w = M(t[m])) && c(p, w)) return w;
            return new f(!1);
        }
        g = u(t, v);
    }
    for(b = _ ? t.next : g.next; !(x = r(b, g)).done;){
        try {
            w = M(x.value);
        } catch (t) {
            h(g, "throw", t);
        }
        if ("object" == typeof w && w && c(p, w)) return w;
    }
    return new f(!1);
};
