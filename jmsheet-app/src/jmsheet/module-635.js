"use strict";
var i = require("./module-27.js"), r = require("./module-60.js"), a = require("./module-71.js"), o = require("./module-53.js"), s = require("./module-91.js"), l = require("./module-68.js"), c = require("./module-187.js"), u = require("./module-48.js"), A = require("./module-73.js"), h = require("./module-57.js"), d = require("./module-89.js"), f = require("./module-102.js"), p = require("./module-327.js"), g = require("./module-87.js"), v = require("./module-141.js"), m = require("./module-145.js"), y = require("./module-221.js"), w = require("./module-265.js"), b = require("./module-403.js"), x = require("./module-266.js"), B = require("./module-140.js"), C = require("./module-98.js"), _ = require("./module-331.js"), S = require("./module-255.js"), k = require("./module-124.js"), I = require("./module-267.js"), L = require("./module-189.js"), M = require("./module-264.js"), T = require("./module-223.js"), D = require("./module-258.js"), F = require("./module-64.js"), E = require("./module-268.js"), O = require("./module-70.js"), P = require("./module-404.js"), N = require("./module-125.js"), U = require("./module-164.js"), Q = require("./module-126.js").forEach, R = M("hidden"), H = "Symbol", j = "prototype", z = U.set, V = U.getterFor(H), G = Object[j], W = r.Symbol, K = W && W[j], q = r.RangeError, X = r.TypeError, Y = r.QObject, J = B.f, Z = C.f, $ = b.f, tt = S.f, et = o([].push), nt = L("symbols"), it = L("op-symbols"), rt = L("wks"), at = !Y || !Y[j] || !Y[j].findChild, ot = function(t, e, n) {
    var i = J(G, e);
    i && delete G[e];
    Z(t, e, n);
    i && t !== G && Z(G, e, i);
}, st = l && u(function() {
    return 7 !== m(Z({}, "a", {
        get: function() {
            return Z(this, "a", {
                value: 7
            }).a;
        }
    })).a;
}) ? ot : Z, lt = function(t, e) {
    var n = nt[t] = m(K);
    return z(n, {
        type: H,
        tag: t,
        description: e
    }), l || (n.description = e), n;
}, ct = function(t, e, n) {
    t === G && ct(it, e, n);
    d(t);
    var i = p(e);
    return d(n), A(nt, i) ? (n.enumerable ? (A(t, R) && t[R][i] && (t[R][i] = !1), n = m(n, {
        enumerable: v(0, !1)
    })) : (A(t, R) || Z(t, R, v(1, m(null))), t[R][i] = !0), st(t, i, n)) : Z(t, i, n);
}, ut = function(t, e) {
    d(t);
    var n = f(e), i = y(n).concat(ft(n));
    return Q(i, function(e) {
        l && !a(At, n, e) || ct(t, e, n[e]);
    }), t;
}, At = function(t) {
    var e = p(t), n = a(tt, this, e);
    return !(this === G && A(nt, e) && !A(it, e)) && (!(n || !A(this, e) || !A(nt, e) || A(this, R) && this[R][e]) || n);
}, ht = function(t, e) {
    var n = f(t), i = p(e);
    if (n !== G || !A(nt, i) || A(it, i)) {
        var r = J(n, i);
        return !r || !A(nt, i) || A(n, R) && n[R][i] || (r.enumerable = !0), r;
    }
}, dt = function(t) {
    var e = $(f(t)), n = [];
    return Q(e, function(t) {
        A(nt, t) || A(T, t) || et(n, t);
    }), n;
}, ft = function(t) {
    var e = t === G, n = $(e ? it : f(t)), i = [];
    return Q(n, function(t) {
        !A(nt, t) || e && !A(G, t) || et(i, nt[t]);
    }), i;
};
c || (W = function() {
    if (h(K, this)) throw new X("Symbol is not a constructor");
    var t = arguments.length && void 0 !== arguments[0] ? g(arguments[0]) : void 0, e = D(t), n = function(t) {
        var i = void 0 === this ? r : this;
        i === G && a(n, it, t);
        A(i, R) && A(i[R], e) && (i[R][e] = !1);
        var o = v(1, t);
        try {
            st(i, e, o);
        } catch (t) {
            if (!(t instanceof q)) throw t;
            ot(i, e, o);
        }
    };
    return l && at && st(G, e, {
        configurable: !0,
        set: n
    }), lt(e, t);
}, k(K = W[j], "toString", function() {
    return V(this).tag;
}), k(W, "withoutSetter", function(t) {
    return lt(D(t), t);
}), S.f = At, C.f = ct, _.f = ut, B.f = ht, w.f = b.f = dt, x.f = ft, E.f = function(t) {
    return lt(F(t), t);
}, l && (I(K, "description", {
    configurable: !0,
    get: function() {
        return V(this).description;
    }
}), s || k(G, "propertyIsEnumerable", At, {
    unsafe: !0
})));
i({
    global: !0,
    constructor: !0,
    wrap: !0,
    forced: !c,
    sham: !c
}, {
    Symbol: W
});
Q(y(rt), function(t) {
    O(t);
});
i({
    target: H,
    stat: !0,
    forced: !c
}, {
    useSetter: function() {
        at = !0;
    },
    useSimple: function() {
        at = !1;
    }
});
i({
    target: "Object",
    stat: !0,
    forced: !c,
    sham: !l
}, {
    create: function(t, e) {
        return void 0 === e ? m(t) : ut(m(t), e);
    },
    defineProperty: ct,
    defineProperties: ut,
    getOwnPropertyDescriptor: ht
});
i({
    target: "Object",
    stat: !0,
    forced: !c
}, {
    getOwnPropertyNames: dt
});
P();
N(W, H);
T[R] = !0;
