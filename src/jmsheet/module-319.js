"use strict";
var i = function() {
    this.__data__ = [];
    this.size = 0;
}, r = require("./module-154.js");
var a = function(t, e) {
    for(var n = t.length; n--;)if (Object(r.a)(t[n][0], e)) return n;
    return -1;
}, o = Array.prototype.splice;
var s = function(t) {
    var e = this.__data__, n = a(e, t);
    return !(n < 0) && (n == e.length - 1 ? e.pop() : o.call(e, n, 1), --this.size, !0);
};
var l = function(t) {
    var e = this.__data__, n = a(e, t);
    return n < 0 ? void 0 : e[n][1];
};
var c = function(t) {
    return a(this.__data__, t) > -1;
};
var u = function(t, e) {
    var n = this.__data__, i = a(n, t);
    return i < 0 ? (++this.size, n.push([
        t,
        e
    ])) : n[i][1] = e, this;
};
function A(t) {
    var e = -1, n = null == t ? 0 : t.length;
    for(this.clear(); ++e < n;){
        var i = t[e];
        this.set(i[0], i[1]);
    }
}
A.prototype.clear = i;
A.prototype.delete = s;
A.prototype.get = l;
A.prototype.has = c;
A.prototype.set = u;
var h = A;
var d = function() {
    this.__data__ = new h;
    this.size = 0;
};
var f = function(t) {
    var e = this.__data__, n = e.delete(t);
    return this.size = e.size, n;
};
var p = function(t) {
    return this.__data__.get(t);
};
var g = function(t) {
    return this.__data__.has(t);
}, v = require("./module-157.js"), m = require("./module-95.js"), y = Object(m.a)(Object, "create");
var w = function() {
    this.__data__ = y ? y(null) : {};
    this.size = 0;
};
var b = function(t) {
    var e = this.has(t) && delete this.__data__[t];
    return this.size -= e ? 1 : 0, e;
}, x = Object.prototype.hasOwnProperty;
var B = function(t) {
    var e = this.__data__;
    if (y) {
        var n = e[t];
        return "__lodash_hash_undefined__" === n ? void 0 : n;
    }
    return x.call(e, t) ? e[t] : void 0;
}, C = Object.prototype.hasOwnProperty;
var _ = function(t) {
    var e = this.__data__;
    return y ? void 0 !== e[t] : C.call(e, t);
};
var S = function(t, e) {
    var n = this.__data__;
    return this.size += this.has(t) ? 0 : 1, n[t] = y && void 0 === e ? "__lodash_hash_undefined__" : e, this;
};
function k(t) {
    var e = -1, n = null == t ? 0 : t.length;
    for(this.clear(); ++e < n;){
        var i = t[e];
        this.set(i[0], i[1]);
    }
}
k.prototype.clear = w;
k.prototype.delete = b;
k.prototype.get = B;
k.prototype.has = _;
k.prototype.set = S;
var I = k;
var L = function() {
    this.size = 0;
    this.__data__ = {
        hash: new I,
        map: new (v.a || h),
        string: new I
    };
};
var M = function(t) {
    var e = typeof t;
    return "string" == e || "number" == e || "symbol" == e || "boolean" == e ? "__proto__" !== t : null === t;
};
var T = function(t, e) {
    var n = t.__data__;
    return M(e) ? n["string" == typeof e ? "string" : "hash"] : n.map;
};
var D = function(t) {
    var e = T(this, t).delete(t);
    return this.size -= e ? 1 : 0, e;
};
var F = function(t) {
    return T(this, t).get(t);
};
var E = function(t) {
    return T(this, t).has(t);
};
var O = function(t, e) {
    var n = T(this, t), i = n.size;
    return n.set(t, e), this.size += n.size == i ? 0 : 1, this;
};
function P(t) {
    var e = -1, n = null == t ? 0 : t.length;
    for(this.clear(); ++e < n;){
        var i = t[e];
        this.set(i[0], i[1]);
    }
}
P.prototype.clear = L;
P.prototype.delete = D;
P.prototype.get = F;
P.prototype.has = E;
P.prototype.set = O;
var N = P;
var U = function(t, e) {
    var n = this.__data__;
    if (n instanceof h) {
        var i = n.__data__;
        if (!v.a || i.length < 199) return i.push([
            t,
            e
        ]), this.size = ++n.size, this;
        n = this.__data__ = new N(i);
    }
    return n.set(t, e), this.size = n.size, this;
};
function Q(t) {
    var e = this.__data__ = new h(t);
    this.size = e.size;
}
Q.prototype.clear = d;
Q.prototype.delete = f;
Q.prototype.get = p;
Q.prototype.has = g;
Q.prototype.set = U;
exports.a = Q;
