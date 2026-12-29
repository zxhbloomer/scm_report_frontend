import * as i from "./zrender-util.js";
var r = 1e-4;
var a = /^(?:(\d{4})(?:[-\/](\d{1,2})(?:[-\/](\d{1,2})(?:[T ](\d{1,2})(?::(\d\d)(?::(\d\d)(?:[.,](\d+))?)?)?(Z|[\+\-]\d\d:?\d\d)?)?)?)?)?$/;
function o(t) {
    if (0 === t) return 0;
    var e = Math.floor(Math.log(t) / Math.LN10);
    return t / Math.pow(10, e) >= 10 && e++, e;
}
export const linearMap = function(t, e, n, i) {
    var r = e[1] - e[0], a = n[1] - n[0];
    if (0 === r) return 0 === a ? n[0] : (n[0] + n[1]) / 2;
    if (i) if (r > 0) {
        if (t <= e[0]) return n[0];
        if (t >= e[1]) return n[1];
    } else {
        if (t >= e[0]) return n[0];
        if (t <= e[1]) return n[1];
    }
    else {
        if (t === e[0]) return n[0];
        if (t === e[1]) return n[1];
    }
    return (t - e[0]) / r * a + n[0];
};
export const parsePercent = function(t, e) {
    switch(t){
        case "center":
        case "middle":
            t = "50%";
            break;
        case "left":
        case "top":
            t = "0%";
            break;
        case "right":
        case "bottom":
            t = "100%";
    }
    return "string" == typeof t ? (n = t, n.replace(/^\s+|\s+$/g, "")).match(/%$/) ? parseFloat(t) / 100 * e : parseFloat(t) : null == t ? NaN : +t;
    var n;
};
export const round = function(t, e, n) {
    return null == e && (e = 10), e = Math.min(Math.max(0, e), 20), t = (+t).toFixed(e), n ? t : +t;
};
export const asc = function(t) {
    return t.sort(function(t, e) {
        return t - e;
    }), t;
};
export const getPrecision = function(t) {
    if (t = +t, isNaN(t)) return 0;
    for(var e = 1, n = 0; Math.round(t * e) / e !== t;)e *= 10, n++;
    return n;
};
export const getPrecisionSafe = function(t) {
    var e = t.toString(), n = e.indexOf("e");
    if (n > 0) {
        var i = +e.slice(n + 1);
        return i < 0 ? -i : 0;
    }
    var r = e.indexOf(".");
    return r < 0 ? 0 : e.length - 1 - r;
};
export const getPixelPrecision = function(t, e) {
    var n = Math.log, i = Math.LN10, r = Math.floor(n(t[1] - t[0]) / i), a = Math.round(n(Math.abs(e[1] - e[0])) / i), o = Math.min(Math.max(-r + a, 0), 20);
    return isFinite(o) ? o : 20;
};
export const getPercentWithPrecision = function(t, e, n) {
    if (!t[e]) return 0;
    var r = i.reduce(t, function(t, e) {
        return t + (isNaN(e) ? 0 : e);
    }, 0);
    if (0 === r) return 0;
    for(var a = Math.pow(10, n), o = i.map(t, function(t) {
        return (isNaN(t) ? 0 : t) / r * a * 100;
    }), s = 100 * a, l = i.map(o, function(t) {
        return Math.floor(t);
    }), c = i.reduce(l, function(t, e) {
        return t + e;
    }, 0), u = i.map(o, function(t, e) {
        return t - l[e];
    }); c < s;){
        for(var A = Number.NEGATIVE_INFINITY, h = null, d = 0, f = u.length; d < f; ++d)u[d] > A && (A = u[d], h = d);
        ++l[h];
        u[h] = 0;
        ++c;
    }
    return l[e] / a;
};
export const MAX_SAFE_INTEGER = 9007199254740991;
export const remRadian = function(t) {
    var e = 2 * Math.PI;
    return (t % e + e) % e;
};
export const isRadianAroundZero = function(t) {
    return t > -1e-4 && t < r;
};
export const parseDate = function(t) {
    if (t instanceof Date) return t;
    if ("string" == typeof t) {
        var e = a.exec(t);
        if (!e) return new Date(NaN);
        if (e[8]) {
            var n = +e[4] || 0;
            return "Z" !== e[8].toUpperCase() && (n -= e[8].slice(0, 3)), new Date(Date.UTC(+e[1], +(e[2] || 1) - 1, +e[3] || 1, n, +(e[5] || 0), +e[6] || 0, +e[7] || 0));
        }
        return new Date(+e[1], +(e[2] || 1) - 1, +e[3] || 1, +e[4] || 0, +(e[5] || 0), +e[6] || 0, +e[7] || 0);
    }
    return null == t ? new Date(NaN) : new Date(Math.round(t));
};
export const quantity = function(t) {
    return Math.pow(10, o(t));
};
export const quantityExponent = o;
export const nice = function(t, e) {
    var n = o(t), i = Math.pow(10, n), r = t / i;
    return t = (e ? r < 1.5 ? 1 : r < 2.5 ? 2 : r < 4 ? 3 : r < 7 ? 5 : 10 : r < 1 ? 1 : r < 2 ? 2 : r < 3 ? 3 : r < 5 ? 5 : 10) * i, n >= -20 ? +t.toFixed(n < 0 ? -n : 0) : t;
};
export const quantile = function(t, e) {
    var n = (t.length - 1) * e + 1, i = Math.floor(n), r = +t[i - 1], a = n - i;
    return a ? r + a * (t[i] - r) : r;
};
export const reformIntervals = function(t) {
    t.sort(function(t, e) {
        return s(t, e, 0) ? -1 : 1;
    });
    for(var e = -1 / 0, n = 1, i = 0; i < t.length;){
        for(var r = t[i].interval, a = t[i].close, o = 0; o < 2; o++)r[o] <= e && (r[o] = e, a[o] = o ? 1 : 1 - n), e = r[o], n = a[o];
        r[0] === r[1] && a[0] * a[1] != 1 ? t.splice(i, 1) : i++;
    }
    return t;
    function s(t, e, n) {
        return t.interval[n] < e.interval[n] || t.interval[n] === e.interval[n] && (t.close[n] - e.close[n] == (n ? -1 : 1) || !n && s(t, e, 1));
    }
};
export const isNumeric = function(t) {
    return t - parseFloat(t) >= 0;
};
