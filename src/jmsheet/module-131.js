require("./module-51.js").__DEV__;
var i = require("./module-47.js"), r = i.makeInner, a = i.getDataItemValue, o = require("./module-3.js"), s = o.createHashMap, l = o.each, c = o.map, u = o.isArray, A = o.isString, h = o.isObject, d = o.isTypedArray, f = o.isArrayLike, p = o.extend, g = (o.assert, require("./module-236.js")), v = require("./module-237.js"), m = v.SOURCE_FORMAT_ORIGINAL, y = v.SOURCE_FORMAT_ARRAY_ROWS, w = v.SOURCE_FORMAT_OBJECT_ROWS, b = v.SOURCE_FORMAT_KEYED_COLUMNS, x = v.SOURCE_FORMAT_UNKNOWN, B = v.SOURCE_FORMAT_TYPED_ARRAY, C = v.SERIES_LAYOUT_BY_ROW, _ = {
    Must: 1,
    Might: 2,
    Not: 3
}, S = r();
function k(t) {
    if (t) {
        var e = s();
        return c(t, function(t, n) {
            if (null == (t = p({}, h(t) ? t : {
                name: t
            })).name) return t;
            t.name += "";
            null == t.displayName && (t.displayName = t.name);
            var i = e.get(t.name);
            return i ? t.name += "-" + i.count++ : e.set(t.name, {
                count: 1
            }), t;
        });
    }
}
function I(t, e, n, i) {
    if (null == i && (i = 1 / 0), e === C) for(var r = 0; r < n.length && r < i; r++)t(n[r] ? n[r][0] : null, r);
    else {
        var a = n[0] || [];
        for(r = 0; r < a.length && r < i; r++)t(a[r], r);
    }
}
function L(t) {
    var e = t.option;
    if (!e.data) return t.ecModel.getComponent("dataset", e.datasetIndex || 0);
}
function M(t, e, n, i, r, o) {
    var s, l, c;
    if (d(t)) return _.Not;
    if (i) {
        var f = i[o];
        h(f) ? (l = f.name, c = f.type) : A(f) && (l = f);
    }
    if (null != c) return "ordinal" === c ? _.Must : _.Not;
    if (e === y) if (n === C) {
        for(var p = t[o], g = 0; g < (p || []).length && g < 5; g++)if (null != (s = S(p[r + g]))) return s;
    } else for(g = 0; g < t.length && g < 5; g++){
        var v = t[r + g];
        if (v && null != (s = S(v[o]))) return s;
    }
    else if (e === w) {
        if (!l) return _.Not;
        for(g = 0; g < t.length && g < 5; g++){
            if ((x = t[g]) && null != (s = S(x[l]))) return s;
        }
    } else if (e === b) {
        if (!l) return _.Not;
        if (!(p = t[l]) || d(p)) return _.Not;
        for(g = 0; g < p.length && g < 5; g++)if (null != (s = S(p[g]))) return s;
    } else if (e === m) for(g = 0; g < t.length && g < 5; g++){
        var x = t[g], B = a(x);
        if (!u(B)) return _.Not;
        if (null != (s = S(B[o]))) return s;
    }
    function S(t) {
        var e = A(t);
        return null != t && isFinite(t) && "" !== t ? e ? _.Might : _.Not : e && "-" !== t ? _.Must : void 0;
    }
    return _.Not;
}
exports.BE_ORDINAL = _;
exports.detectSourceFormat = function(t) {
    var e = t.option.source, n = x;
    if (d(e)) n = B;
    else if (u(e)) {
        0 === e.length && (n = y);
        for(var i = 0, r = e.length; i < r; i++){
            var a = e[i];
            if (null != a) {
                if (u(a)) {
                    n = y;
                    break;
                }
                if (h(a)) {
                    n = w;
                    break;
                }
            }
        }
    } else if (h(e)) {
        for(var o in e)if (e.hasOwnProperty(o) && f(e[o])) {
            n = b;
            break;
        }
    } else if (null != e) throw new Error("Invalid data");
    S(t).sourceFormat = n;
};
exports.getSource = function(t) {
    return S(t).source;
};
exports.resetSourceDefaulter = function(t) {
    S(t).datasetMap = s();
};
exports.prepareSource = function(t) {
    var e = t.option, n = e.data, i = d(n) ? B : m, r = !1, o = e.seriesLayoutBy, s = e.sourceHeader, c = e.dimensions, h = L(t);
    if (h) {
        var f = h.option;
        n = f.source;
        i = S(h).sourceFormat;
        r = !0;
        o = o || f.seriesLayoutBy;
        null == s && (s = f.sourceHeader);
        c = c || f.dimensions;
    }
    var p = function(t, e, n, i, r) {
        if (!t) return {
            dimensionsDefine: k(r)
        };
        var o, s;
        if (e === y) "auto" === i || null == i ? I(function(t) {
            null != t && "-" !== t && (A(t) ? null == s && (s = 1) : s = 0);
        }, n, t, 10) : s = i ? 1 : 0, r || 1 !== s || (r = [], I(function(t, e) {
            r[e] = null != t ? t : "";
        }, n, t)), o = r ? r.length : n === C ? t.length : t[0] ? t[0].length : null;
        else if (e === w) r || (r = function(t) {
            var e, n = 0;
            for(; n < t.length && !(e = t[n++]););
            if (e) {
                var i = [];
                return l(e, function(t, e) {
                    i.push(e);
                }), i;
            }
        }(t));
        else if (e === b) r || (r = [], l(t, function(t, e) {
            r.push(e);
        }));
        else if (e === m) {
            var c = a(t[0]);
            o = u(c) && c.length || 1;
        }
        return {
            startIndex: s,
            dimensionsDefine: k(r),
            dimensionsDetectCount: o
        };
    }(n, i, o, s, c);
    S(t).source = new g({
        data: n,
        fromDataset: r,
        seriesLayoutBy: o,
        sourceFormat: i,
        dimensionsDefine: p.dimensionsDefine,
        startIndex: p.startIndex,
        dimensionsDetectCount: p.dimensionsDetectCount,
        encodeDefine: e.encode
    });
};
exports.makeSeriesEncodeForAxisCoordSys = function(t, e, n) {
    var i = {}, r = L(e);
    if (!r || !t) return i;
    var a, o, s = [], c = [], u = e.ecModel, A = S(u).datasetMap, d = r.uid + "_" + n.seriesLayoutBy;
    t = t.slice();
    l(t, function(e, n) {
        !h(e) && (t[n] = {
            name: e
        });
        "ordinal" === e.type && null == a && (a = n, o = g(t[n]));
        i[e.name] = [];
    });
    var f = A.get(d) || A.set(d, {
        categoryWayDim: o,
        valueWayDim: 0
    });
    function p(t, e, n) {
        for(var i = 0; i < n; i++)t.push(e + i);
    }
    function g(t) {
        var e = t.dimsDef;
        return e ? e.length : 1;
    }
    return l(t, function(t, e) {
        var n = t.name, r = g(t);
        if (null == a) {
            var o = f.valueWayDim;
            p(i[n], o, r);
            p(c, o, r);
            f.valueWayDim += r;
        } else if (a === e) p(i[n], 0, r), p(s, 0, r);
        else {
            o = f.categoryWayDim;
            p(i[n], o, r);
            p(c, o, r);
            f.categoryWayDim += r;
        }
    }), s.length && (i.itemName = s), c.length && (i.seriesName = c), i;
};
exports.makeSeriesEncodeForNameBased = function(t, e, n) {
    var i = {};
    if (!L(t)) return i;
    var r, a = e.sourceFormat, o = e.dimensionsDefine;
    a !== w && a !== b || l(o, function(t, e) {
        "name" === (h(t) ? t.name : t) && (r = e);
    });
    var s = function() {
        for(var t = {}, i = {}, s = [], l = 0, c = Math.min(5, n); l < c; l++){
            var u = M(e.data, a, e.seriesLayoutBy, o, e.startIndex, l);
            s.push(u);
            var A = u === _.Not;
            if (A && null == t.v && l !== r && (t.v = l), (null == t.n || t.n === t.v || !A && s[t.n] === _.Not) && (t.n = l), h(t) && s[t.n] !== _.Not) return t;
            A || (u === _.Might && null == i.v && l !== r && (i.v = l), null != i.n && i.n !== i.v || (i.n = l));
        }
        function h(t) {
            return null != t.v && null != t.n;
        }
        return h(t) ? t : h(i) ? i : null;
    }();
    if (s) {
        i.value = s.v;
        var c = null != r ? r : s.n;
        i.itemName = [
            c
        ];
        i.seriesName = [
            c
        ];
    }
    return i;
};
exports.guessOrdinal = function(t, e) {
    return M(t.data, t.sourceFormat, t.seriesLayoutBy, t.dimensionsDefine, t.startIndex, e);
};
