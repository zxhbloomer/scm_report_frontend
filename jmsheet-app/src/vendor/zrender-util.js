var n = {
    "[object Function]": 1,
    "[object RegExp]": 1,
    "[object Date]": 1,
    "[object Error]": 1,
    "[object CanvasGradient]": 1,
    "[object CanvasPattern]": 1,
    "[object Image]": 1,
    "[object Canvas]": 1
}, i = {
    "[object Int8Array]": 1,
    "[object Uint8Array]": 1,
    "[object Uint8ClampedArray]": 1,
    "[object Int16Array]": 1,
    "[object Uint16Array]": 1,
    "[object Int32Array]": 1,
    "[object Uint32Array]": 1,
    "[object Float32Array]": 1,
    "[object Float64Array]": 1
}, r = Object.prototype.toString, a = Array.prototype, o = a.forEach, s = a.filter, l = a.slice, c = a.map, u = a.reduce, A = {};
function h(t) {
    if (null == t || "object" != typeof t) return t;
    var e = t, a = r.call(t);
    if ("[object Array]" === a) {
        if (!C(t)) {
            e = [];
            for(var o = 0, s = t.length; o < s; o++)e[o] = h(t[o]);
        }
    } else if (i[a]) {
        if (!C(t)) {
            var l = t.constructor;
            if (t.constructor.from) e = l.from(t);
            else {
                e = new l(t.length);
                for(o = 0, s = t.length; o < s; o++)e[o] = h(t[o]);
            }
        }
    } else if (!n[a] && !C(t) && !x(t)) for(var c in e = {}, t)t.hasOwnProperty(c) && (e[c] = h(t[c]));
    return e;
}
function d(t, e, n) {
    if (!w(e) || !w(t)) return n ? h(e) : t;
    for(var i in e)if (e.hasOwnProperty(i)) {
        var r = t[i], a = e[i];
        !w(a) || !w(r) || y(a) || y(r) || x(a) || x(r) || b(a) || b(r) || C(a) || C(r) ? !n && i in t || (t[i] = h(e[i])) : d(r, a, n);
    }
    return t;
}
function f(t, e, n) {
    for(var i in e)e.hasOwnProperty(i) && (n ? null != e[i] : null == t[i]) && (t[i] = e[i]);
    return t;
}
var p, g = function() {
    return A.createCanvas();
};
function v(t, e, n) {
    if (t && e) if (t.forEach && t.forEach === o) t.forEach(e, n);
    else if (t.length === +t.length) for(var i = 0, r = t.length; i < r; i++)e.call(n, t[i], i, t);
    else for(var a in t)t.hasOwnProperty(a) && e.call(n, t[a], a, t);
}
function m(t, e) {
    var n = l.call(arguments, 2);
    return function() {
        return t.apply(e, n.concat(l.call(arguments)));
    };
}
function y(t) {
    return "[object Array]" === r.call(t);
}
function w(t) {
    var e = typeof t;
    return "function" === e || !!t && "object" === e;
}
function b(t) {
    return !!n[r.call(t)];
}
function x(t) {
    return "object" == typeof t && "number" == typeof t.nodeType && "object" == typeof t.ownerDocument;
}
A.createCanvas = function() {
    return document.createElement("canvas");
};
var B = "__ec_primitive__";
function C(t) {
    return t[B];
}
function _(t) {
    var e = y(t);
    this.data = {};
    var n = this;
    function i(t, i) {
        e ? n.set(t, i) : n.set(i, t);
    }
    t instanceof _ ? t.each(i) : t && v(t, i);
}
_.prototype = {
    constructor: _,
    get: function(t) {
        return this.data.hasOwnProperty(t) ? this.data[t] : null;
    },
    set: function(t, e) {
        return this.data[t] = e;
    },
    each: function(t, e) {
        for(var n in void 0 !== e && (t = m(t, e)), this.data)this.data.hasOwnProperty(n) && t(this.data[n], n);
    },
    removeKey: function(t) {
        delete this.data[t];
    }
};
export const $override = function(t, e) {
    "createCanvas" === t && (p = null);
    A[t] = e;
};
export const clone = h;
export const merge = d;
export const mergeAll = function(t, e) {
    for(var n = t[0], i = 1, r = t.length; i < r; i++)n = d(n, t[i], e);
    return n;
};
export const extend = function(t, e) {
    for(var n in e)e.hasOwnProperty(n) && (t[n] = e[n]);
    return t;
};
export const defaults = f;
export const createCanvas = g;
export const getContext = function() {
    return p || (p = g().getContext("2d")), p;
};
export const indexOf = function(t, e) {
    if (t) {
        if (t.indexOf) return t.indexOf(e);
        for(var n = 0, i = t.length; n < i; n++)if (t[n] === e) return n;
    }
    return -1;
};
export const inherits = function(t, e) {
    var n = t.prototype;
    function i() {}
    for(var r in i.prototype = e.prototype, t.prototype = new i, n)n.hasOwnProperty(r) && (t.prototype[r] = n[r]);
    t.prototype.constructor = t;
    t.superClass = e;
};
export const mixin = function(t, e, n) {
    f(t = "prototype" in t ? t.prototype : t, e = "prototype" in e ? e.prototype : e, n);
};
export const isArrayLike = function(t) {
    if (t) return "string" != typeof t && "number" == typeof t.length;
};
export const each = v;
export const map = function(t, e, n) {
    if (t && e) {
        if (t.map && t.map === c) return t.map(e, n);
        for(var i = [], r = 0, a = t.length; r < a; r++)i.push(e.call(n, t[r], r, t));
        return i;
    }
};
export const reduce = function(t, e, n, i) {
    if (t && e) {
        if (t.reduce && t.reduce === u) return t.reduce(e, n, i);
        for(var r = 0, a = t.length; r < a; r++)n = e.call(i, n, t[r], r, t);
        return n;
    }
};
export const filter = function(t, e, n) {
    if (t && e) {
        if (t.filter && t.filter === s) return t.filter(e, n);
        for(var i = [], r = 0, a = t.length; r < a; r++)e.call(n, t[r], r, t) && i.push(t[r]);
        return i;
    }
};
export const find = function(t, e, n) {
    if (t && e) {
        for(var i = 0, r = t.length; i < r; i++)if (e.call(n, t[i], i, t)) return t[i];
    }
};
export const bind = m;
export const curry = function(t) {
    var e = l.call(arguments, 1);
    return function() {
        return t.apply(this, e.concat(l.call(arguments)));
    };
};
export const isArray = y;
export const isFunction = function(t) {
    return "function" == typeof t;
};
export const isString = function(t) {
    return "[object String]" === r.call(t);
};
export const isObject = w;
export const isBuiltInObject = b;
export const isTypedArray = function(t) {
    return !!i[r.call(t)];
};
export const isDom = x;
export const eqNaN = function(t) {
    return t != t;
};
export const retrieve = function(t) {
    for(var e = 0, n = arguments.length; e < n; e++)if (null != arguments[e]) return arguments[e];
};
export const retrieve2 = function(t, e) {
    return null != t ? t : e;
};
export const retrieve3 = function(t, e, n) {
    return null != t ? t : null != e ? e : n;
};
export const slice = function() {
    return Function.call.apply(l, arguments);
};
export const normalizeCssArray = function(t) {
    if ("number" == typeof t) return [
        t,
        t,
        t,
        t
    ];
    var e = t.length;
    return 2 === e ? [
        t[0],
        t[1],
        t[0],
        t[1]
    ] : 3 === e ? [
        t[0],
        t[1],
        t[2],
        t[1]
    ] : t;
};
export const assert = function(t, e) {
    if (!t) throw new Error(e);
};
export const trim = function(t) {
    return null == t ? null : "function" == typeof t.trim ? t.trim() : t.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
};
export const setAsPrimitive = function(t) {
    t[B] = !0;
};
export const isPrimitive = C;
export const createHashMap = function(t) {
    return new _(t);
};
export const concatArray = function(t, e) {
    for(var n = new t.constructor(t.length + e.length), i = 0; i < t.length; i++)n[i] = t[i];
    var r = t.length;
    for(i = 0; i < e.length; i++)n[i + r] = e[i];
    return n;
};
export const noop = function() {};
