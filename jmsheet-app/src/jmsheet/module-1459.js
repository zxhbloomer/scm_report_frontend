"use strict";
var i = require("./module-319.js");
var r = function(t, e) {
    for(var n = -1, i = null == t ? 0 : t.length; ++n < i && !1 !== e(t[n], n, t););
    return t;
}, a = require("./module-312.js"), o = require("./module-119.js"), s = require("./module-323.js"), l = require("./module-209.js"), c = require("./module-311.js"), u = Object(c.a)(Object.keys, Object), A = Object.prototype.hasOwnProperty;
var h = function(t) {
    if (!Object(l.a)(t)) return u(t);
    var e = [];
    for(var n in Object(t))A.call(t, n) && "constructor" != n && e.push(n);
    return e;
}, d = require("./module-155.js");
var f = function(t) {
    return Object(d.a)(t) ? Object(s.a)(t) : h(t);
};
var p = function(t, e) {
    return t && Object(o.a)(e, f(e), t);
}, g = require("./module-120.js");
var v = function(t, e) {
    return t && Object(o.a)(e, Object(g.a)(e), t);
}, m = require("./module-310.js"), y = require("./module-308.js");
var w = function(t, e) {
    for(var n = -1, i = null == t ? 0 : t.length, r = 0, a = []; ++n < i;){
        var o = t[n];
        e(o, n, t) && (a[r++] = o);
    }
    return a;
};
var b = function() {
    return [];
}, x = Object.prototype.propertyIsEnumerable, B = Object.getOwnPropertySymbols, C = B ? function(t) {
    return null == t ? [] : (t = Object(t), w(B(t), function(e) {
        return x.call(t, e);
    }));
} : b;
var _ = function(t, e) {
    return Object(o.a)(t, C(t), e);
};
var S = function(t, e) {
    for(var n = -1, i = e.length, r = t.length; ++n < i;)t[r + n] = e[n];
    return t;
}, k = require("./module-210.js"), I = Object.getOwnPropertySymbols ? function(t) {
    for(var e = []; t;)S(e, C(t)), t = Object(k.a)(t);
    return e;
} : b;
var L = function(t, e) {
    return Object(o.a)(t, I(t), e);
}, M = require("./module-133.js");
var T = function(t, e, n) {
    var i = e(t);
    return Object(M.a)(t) ? i : S(i, n(t));
};
var D = function(t) {
    return T(t, f, C);
};
var F = function(t) {
    return T(t, g.a, I);
}, E = require("./module-95.js"), O = require("./module-76.js"), P = Object(E.a)(O.a, "DataView"), N = require("./module-157.js"), U = Object(E.a)(O.a, "Promise"), Q = Object(E.a)(O.a, "Set"), R = Object(E.a)(O.a, "WeakMap"), H = require("./module-111.js"), j = require("./module-137.js"), z = "[object Map]", V = "[object Promise]", G = "[object Set]", W = "[object WeakMap]", K = "[object DataView]", q = Object(j.a)(P), X = Object(j.a)(N.a), Y = Object(j.a)(U), J = Object(j.a)(Q), Z = Object(j.a)(R), $ = H.a;
(P && $(new P(new ArrayBuffer(1))) != K || N.a && $(new N.a) != z || U && $(U.resolve()) != V || Q && $(new Q) != G || R && $(new R) != W) && ($ = function(t) {
    var e = Object(H.a)(t), n = "[object Object]" == e ? t.constructor : void 0, i = n ? Object(j.a)(n) : "";
    if (i) switch(i){
        case q:
            return K;
        case X:
            return z;
        case Y:
            return V;
        case J:
            return G;
        case Z:
            return W;
    }
    return e;
});
var tt = $, et = Object.prototype.hasOwnProperty;
var nt = function(t) {
    var e = t.length, n = new t.constructor(e);
    return e && "string" == typeof t[0] && et.call(t, "index") && (n.index = t.index, n.input = t.input), n;
}, it = require("./module-213.js");
var rt = function(t, e) {
    var n = e ? Object(it.a)(t.buffer) : t.buffer;
    return new t.constructor(n, t.byteOffset, t.byteLength);
}, at = /\w*$/;
var ot = function(t) {
    var e = new t.constructor(t.source, at.exec(t));
    return e.lastIndex = t.lastIndex, e;
}, st = require("./module-135.js"), lt = st.a ? st.a.prototype : void 0, ct = lt ? lt.valueOf : void 0;
var ut = function(t) {
    return ct ? Object(ct.call(t)) : {};
}, At = require("./module-315.js");
var ht = function(t, e, n) {
    var i = t.constructor;
    switch(e){
        case "[object ArrayBuffer]":
            return Object(it.a)(t);
        case "[object Boolean]":
        case "[object Date]":
            return new i(+t);
        case "[object DataView]":
            return rt(t, n);
        case "[object Float32Array]":
        case "[object Float64Array]":
        case "[object Int8Array]":
        case "[object Int16Array]":
        case "[object Int32Array]":
        case "[object Uint8Array]":
        case "[object Uint8ClampedArray]":
        case "[object Uint16Array]":
        case "[object Uint32Array]":
            return Object(At.a)(t, n);
        case "[object Map]":
        case "[object Set]":
            return new i;
        case "[object Number]":
        case "[object String]":
            return new i(t);
        case "[object RegExp]":
            return ot(t);
        case "[object Symbol]":
            return ut(t);
    }
}, dt = require("./module-324.js"), ft = require("./module-208.js"), pt = require("./module-93.js");
var gt = function(t) {
    return Object(pt.a)(t) && "[object Map]" == tt(t);
}, vt = require("./module-212.js"), mt = require("./module-136.js"), yt = mt.a && mt.a.isMap, wt = yt ? Object(vt.a)(yt) : gt, bt = require("./module-88.js");
var xt = function(t) {
    return Object(pt.a)(t) && "[object Set]" == tt(t);
}, Bt = mt.a && mt.a.isSet, Ct = Bt ? Object(vt.a)(Bt) : xt, _t = "[object Arguments]", St = "[object Function]", kt = "[object Object]", It = {};
It[_t] = It["[object Array]"] = It["[object ArrayBuffer]"] = It["[object DataView]"] = It["[object Boolean]"] = It["[object Date]"] = It["[object Float32Array]"] = It["[object Float64Array]"] = It["[object Int8Array]"] = It["[object Int16Array]"] = It["[object Int32Array]"] = It["[object Map]"] = It["[object Number]"] = It[kt] = It["[object RegExp]"] = It["[object Set]"] = It["[object String]"] = It["[object Symbol]"] = It["[object Uint8Array]"] = It["[object Uint8ClampedArray]"] = It["[object Uint16Array]"] = It["[object Uint32Array]"] = !0;
It["[object Error]"] = It[St] = It["[object WeakMap]"] = !1;
var Lt = function t(e, n, o, s, l, c) {
    var u, A = 1 & n, h = 2 & n, d = 4 & n;
    if (o && (u = l ? o(e, s, l, c) : o(e)), void 0 !== u) return u;
    if (!Object(bt.a)(e)) return e;
    var w = Object(M.a)(e);
    if (w) {
        if (u = nt(e), !A) return Object(y.a)(e, u);
    } else {
        var b = tt(e), x = b == St || "[object GeneratorFunction]" == b;
        if (Object(ft.a)(e)) return Object(m.a)(e, A);
        if (b == kt || b == _t || x && !l) {
            if (u = h || x ? {} : Object(dt.a)(e), !A) return h ? L(e, v(u, e)) : _(e, p(u, e));
        } else {
            if (!It[b]) return l ? e : {};
            u = ht(e, b, A);
        }
    }
    c || (c = new i.a);
    var B = c.get(e);
    if (B) return B;
    c.set(e, u);
    Ct(e) ? e.forEach(function(i) {
        u.add(t(i, n, o, i, e, c));
    }) : wt(e) && e.forEach(function(i, r) {
        u.set(r, t(i, n, o, r, e, c));
    });
    var C = d ? h ? F : D : h ? g.a : f, S = w ? void 0 : C(e);
    return r(S || e, function(i, r) {
        S && (i = e[r = i]);
        Object(a.a)(u, r, t(i, n, o, r, e, c));
    }), u;
};
exports.a = function(t) {
    return Lt(t, 5);
};
