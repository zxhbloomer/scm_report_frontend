"use strict";
require("./module-128.js");
require("./module-1304.js");
var i = require("./module-27.js"), r = require("./module-60.js"), a = require("./module-448.js"), o = require("./module-78.js"), s = require("./module-71.js"), l = require("./module-53.js"), c = require("./module-68.js"), u = require("./module-1305.js"), A = require("./module-124.js"), h = require("./module-267.js"), d = require("./module-439.js"), f = require("./module-125.js"), p = require("./module-410.js"), g = require("./module-164.js"), v = require("./module-273.js"), m = require("./module-67.js"), y = require("./module-73.js"), w = require("./module-122.js"), b = require("./module-144.js"), x = require("./module-89.js"), B = require("./module-69.js"), C = require("./module-87.js"), _ = require("./module-145.js"), S = require("./module-141.js"), k = require("./module-336.js"), I = require("./module-224.js"), L = require("./module-270.js"), M = require("./module-345.js"), T = require("./module-64.js"), D = require("./module-454.js"), F = T("iterator"), E = "URLSearchParams", O = E + "Iterator", P = g.set, N = g.getterFor(E), U = g.getterFor(O), Q = a("fetch"), R = a("Request"), H = a("Headers"), j = R && R.prototype, z = H && H.prototype, V = r.TypeError, G = r.encodeURIComponent, W = String.fromCharCode, K = o("String", "fromCodePoint"), q = parseInt, X = l("".charAt), Y = l([].join), J = l([].push), Z = l("".replace), $ = l([].shift), tt = l([].splice), et = l("".split), nt = l("".slice), it = l(/./.exec), rt = /\+/g, at = /^[0-9a-f]+$/i, ot = function(t, e) {
    var n = nt(t, e, e + 2);
    return it(at, n) ? q(n, 16) : NaN;
}, st = function(t) {
    for(var e = 0, n = 128; n > 0 && t & n; n >>= 1)e++;
    return e;
}, lt = function(t) {
    var e = null;
    switch(t.length){
        case 1:
            e = t[0];
            break;
        case 2:
            e = (31 & t[0]) << 6 | 63 & t[1];
            break;
        case 3:
            e = (15 & t[0]) << 12 | (63 & t[1]) << 6 | 63 & t[2];
            break;
        case 4:
            e = (7 & t[0]) << 18 | (63 & t[1]) << 12 | (63 & t[2]) << 6 | 63 & t[3];
    }
    return e > 1114111 ? null : e;
}, ct = function(t) {
    for(var e = (t = Z(t, rt, " ")).length, n = "", i = 0; i < e;){
        var r = X(t, i);
        if ("%" === r) {
            if ("%" === X(t, i + 1) || i + 3 > e) {
                n += "%";
                i++;
                continue;
            }
            var a = ot(t, i + 1);
            if (a != a) {
                n += r;
                i++;
                continue;
            }
            i += 2;
            var o = st(a);
            if (0 === o) r = W(a);
            else {
                if (1 === o || o > 4) {
                    n += "�";
                    i++;
                    continue;
                }
                for(var s = [
                    a
                ], l = 1; l < o && !(++i + 3 > e || "%" !== X(t, i));){
                    var c = ot(t, i + 1);
                    if (c != c) {
                        i += 3;
                        break;
                    }
                    if (c > 191 || c < 128) break;
                    J(s, c);
                    i += 2;
                    l++;
                }
                if (s.length !== o) {
                    n += "�";
                    continue;
                }
                var u = lt(s);
                null === u ? n += "�" : r = K(u);
            }
        }
        n += r;
        i++;
    }
    return n;
}, ut = /[!'()~]|%20/g, At = {
    "!": "%21",
    "'": "%27",
    "(": "%28",
    ")": "%29",
    "~": "%7E",
    "%20": "+"
}, ht = function(t) {
    return At[t];
}, dt = function(t) {
    return Z(G(t), ut, ht);
}, ft = p(function(t, e) {
    P(this, {
        type: O,
        target: N(t).entries,
        index: 0,
        kind: e
    });
}, E, function() {
    var t = U(this), e = t.target, n = t.index++;
    if (!e || n >= e.length) return t.target = null, L(void 0, !0);
    var i = e[n];
    switch(t.kind){
        case "keys":
            return L(i.key, !1);
        case "values":
            return L(i.value, !1);
    }
    return L([
        i.key,
        i.value
    ], !1);
}, !0), pt = function(t) {
    this.entries = [];
    this.url = null;
    void 0 !== t && (B(t) ? this.parseObject(t) : this.parseQuery("string" == typeof t ? "?" === X(t, 0) ? nt(t, 1) : t : C(t)));
};
pt.prototype = {
    type: E,
    bindURL: function(t) {
        this.url = t;
        this.update();
    },
    parseObject: function(t) {
        var e, n, i, r, a, o, l, c = this.entries, u = I(t);
        if (u) for(n = (e = k(t, u)).next; !(i = s(n, e)).done;){
            if (a = (r = k(x(i.value))).next, (o = s(a, r)).done || (l = s(a, r)).done || !s(a, r).done) throw new V("Expected sequence with length 2");
            J(c, {
                key: C(o.value),
                value: C(l.value)
            });
        }
        else for(var A in t)y(t, A) && J(c, {
            key: A,
            value: C(t[A])
        });
    },
    parseQuery: function(t) {
        if (t) for(var e, n, i = this.entries, r = et(t, "&"), a = 0; a < r.length;)(e = r[a++]).length && (n = et(e, "="), J(i, {
            key: ct($(n)),
            value: ct(Y(n, "="))
        }));
    },
    serialize: function() {
        for(var t, e = this.entries, n = [], i = 0; i < e.length;)t = e[i++], J(n, dt(t.key) + "=" + dt(t.value));
        return Y(n, "&");
    },
    update: function() {
        this.entries.length = 0;
        this.parseQuery(this.url.query);
    },
    updateURL: function() {
        this.url && this.url.update();
    }
};
var gt = function() {
    v(this, vt);
    var t = P(this, new pt(arguments.length > 0 ? arguments[0] : void 0));
    c || (this.size = t.entries.length);
}, vt = gt.prototype;
if (d(vt, {
    append: function(t, e) {
        var n = N(this);
        M(arguments.length, 2);
        J(n.entries, {
            key: C(t),
            value: C(e)
        });
        c || this.length++;
        n.updateURL();
    },
    delete: function(t) {
        for(var e = N(this), n = M(arguments.length, 1), i = e.entries, r = C(t), a = n < 2 ? void 0 : arguments[1], o = void 0 === a ? a : C(a), s = 0; s < i.length;){
            var l = i[s];
            if (l.key !== r || void 0 !== o && l.value !== o) s++;
            else if (tt(i, s, 1), void 0 !== o) break;
        }
        c || (this.size = i.length);
        e.updateURL();
    },
    get: function(t) {
        var e = N(this).entries;
        M(arguments.length, 1);
        for(var n = C(t), i = 0; i < e.length; i++)if (e[i].key === n) return e[i].value;
        return null;
    },
    getAll: function(t) {
        var e = N(this).entries;
        M(arguments.length, 1);
        for(var n = C(t), i = [], r = 0; r < e.length; r++)e[r].key === n && J(i, e[r].value);
        return i;
    },
    has: function(t) {
        for(var e = N(this).entries, n = M(arguments.length, 1), i = C(t), r = n < 2 ? void 0 : arguments[1], a = void 0 === r ? r : C(r), o = 0; o < e.length;){
            var s = e[o++];
            if (s.key === i && (void 0 === a || s.value === a)) return !0;
        }
        return !1;
    },
    set: function(t, e) {
        var n = N(this);
        M(arguments.length, 1);
        for(var i, r = n.entries, a = !1, o = C(t), s = C(e), l = 0; l < r.length; l++)(i = r[l]).key === o && (a ? tt(r, l--, 1) : (a = !0, i.value = s));
        a || J(r, {
            key: o,
            value: s
        });
        c || (this.size = r.length);
        n.updateURL();
    },
    sort: function() {
        var t = N(this);
        D(t.entries, function(t, e) {
            return t.key > e.key ? 1 : -1;
        });
        t.updateURL();
    },
    forEach: function(t) {
        for(var e, n = N(this).entries, i = w(t, arguments.length > 1 ? arguments[1] : void 0), r = 0; r < n.length;)i((e = n[r++]).value, e.key, this);
    },
    keys: function() {
        return new ft(this, "keys");
    },
    values: function() {
        return new ft(this, "values");
    },
    entries: function() {
        return new ft(this, "entries");
    }
}, {
    enumerable: !0
}), A(vt, F, vt.entries, {
    name: "entries"
}), A(vt, "toString", function() {
    return N(this).serialize();
}, {
    enumerable: !0
}), c && h(vt, "size", {
    get: function() {
        return N(this).entries.length;
    },
    configurable: !0,
    enumerable: !0
}), f(gt, E), i({
    global: !0,
    constructor: !0,
    forced: !u
}, {
    URLSearchParams: gt
}), !u && m(H)) {
    var mt = l(z.has), yt = l(z.set), wt = function(t) {
        if (B(t)) {
            var e, n = t.body;
            if (b(n) === E) return e = t.headers ? new H(t.headers) : new H, mt(e, "content-type") || yt(e, "content-type", "application/x-www-form-urlencoded;charset=UTF-8"), _(t, {
                body: S(0, C(n)),
                headers: S(0, e)
            });
        }
        return t;
    };
    if (m(Q) && i({
        global: !0,
        enumerable: !0,
        dontCallGetSet: !0,
        forced: !0
    }, {
        fetch: function(t) {
            return Q(t, arguments.length > 1 ? wt(arguments[1]) : {});
        }
    }), m(R)) {
        var bt = function(t) {
            return v(this, j), new R(t, arguments.length > 1 ? wt(arguments[1]) : {});
        };
        j.constructor = bt;
        bt.prototype = j;
        i({
            global: !0,
            constructor: !0,
            dontCallGetSet: !0,
            forced: !0
        }, {
            Request: bt
        });
    }
}
module.exports = {
    URLSearchParams: gt,
    getState: N
};
