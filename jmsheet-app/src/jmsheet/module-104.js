require("./module-51.js").__DEV__;
var i = require("./module-3.js"), r = require("./module-75.js"), a = require("./module-175.js"), o = require("./module-236.js"), s = require("./module-174.js"), l = s.defaultDimValueGetters, c = s.DefaultDataProvider, u = require("./module-238.js").summarizeDimensions, A = require("./module-502.js"), h = i.isObject, d = "undefined", f = {
    float: typeof Float64Array === d ? Array : Float64Array,
    int: typeof Int32Array === d ? Array : Int32Array,
    ordinal: Array,
    number: Array,
    time: Array
}, p = typeof Uint32Array === d ? Array : Uint32Array, g = typeof Int32Array === d ? Array : Int32Array, v = typeof Uint16Array === d ? Array : Uint16Array;
function m(t) {
    return t._rawCount > 65535 ? p : v;
}
var y = [
    "hasItemOption",
    "_nameList",
    "_idList",
    "_invertedIndicesMap",
    "_rawData",
    "_chunkSize",
    "_chunkCount",
    "_dimValueGetter",
    "_count",
    "_rawCount",
    "_nameDimIdx",
    "_idDimIdx"
], w = [
    "_extent",
    "_approximateExtent",
    "_rawExtent"
];
function b(t, e) {
    i.each(y.concat(e.__wrappedMethods || []), function(n) {
        e.hasOwnProperty(n) && (t[n] = e[n]);
    });
    t.__wrappedMethods = e.__wrappedMethods;
    i.each(w, function(n) {
        t[n] = i.clone(e[n]);
    });
    t._calculationInfo = i.extend(e._calculationInfo);
}
var x = function(t, e) {
    t = t || [
        "x",
        "y"
    ];
    for(var n = {}, r = [], a = {}, o = 0; o < t.length; o++){
        var s = t[o];
        i.isString(s) ? s = new A({
            name: s
        }) : s instanceof A || (s = new A(s));
        var l = s.name;
        s.type = s.type || "float";
        s.coordDim || (s.coordDim = l, s.coordDimIndex = 0);
        s.otherDims = s.otherDims || {};
        r.push(l);
        n[l] = s;
        s.index = o;
        s.createInvertedIndices && (a[l] = []);
    }
    this.dimensions = r;
    this._dimensionInfos = n;
    this.hostModel = e;
    this.dataType;
    this._indices = null;
    this._count = 0;
    this._rawCount = 0;
    this._storage = {};
    this._nameList = [];
    this._idList = [];
    this._optionModels = [];
    this._visual = {};
    this._layout = {};
    this._itemVisuals = [];
    this.hasItemVisual = {};
    this._itemLayouts = [];
    this._graphicEls = [];
    this._chunkSize = 1e5;
    this._chunkCount = 0;
    this._rawData;
    this._rawExtent = {};
    this._extent = {};
    this._approximateExtent = {};
    this._dimensionsSummary = u(this);
    this._invertedIndicesMap = a;
    this._calculationInfo = {};
    this.userOutput = this._dimensionsSummary.userOutput;
}, B = x.prototype;
function C(t, e, n, i, r) {
    var a = f[e.type], o = i - 1, s = e.name, l = t[s][o];
    if (l && l.length < n) {
        for(var c = new a(Math.min(r - o * n, n)), u = 0; u < l.length; u++)c[u] = l[u];
        t[s][o] = c;
    }
    for(var A = i * n; A < r; A += n)t[s].push(new a(Math.min(r - A, n)));
}
function _(t) {
    var e = t._invertedIndicesMap;
    i.each(e, function(n, i) {
        var r = t._dimensionInfos[i].ordinalMeta;
        if (r) {
            n = e[i] = new g(r.categories.length);
            for(var a = 0; a < n.length; a++)n[a] = -1;
            for(a = 0; a < t._count; a++)n[t.get(i, a)] = a;
        }
    });
}
function S(t, e, n) {
    var i;
    if (null != e) {
        var r = t._chunkSize, a = Math.floor(n / r), o = n % r, s = t.dimensions[e], l = t._storage[s][a];
        if (l) {
            i = l[o];
            var c = t._dimensionInfos[s].ordinalMeta;
            c && c.categories.length && (i = c.categories[i]);
        }
    }
    return i;
}
function k(t) {
    return t;
}
function I(t) {
    return t < this._count && t >= 0 ? this._indices[t] : -1;
}
function L(t, e) {
    var n = t._idList[e];
    return null == n && (n = S(t, t._idDimIdx, e)), null == n && (n = "e\0\0" + e), n;
}
function M(t) {
    return i.isArray(t) || (t = [
        t
    ]), t;
}
function T(t, e) {
    var n = t.dimensions, r = new x(i.map(n, t.getDimensionInfo, t), t.hostModel);
    b(r, t);
    for(var a = r._storage = {}, o = t._storage, s = 0; s < n.length; s++){
        var l = n[s];
        o[l] && (i.indexOf(e, l) >= 0 ? (a[l] = D(o[l]), r._rawExtent[l] = F(), r._extent[l] = null) : a[l] = o[l]);
    }
    return r;
}
function D(t) {
    for(var e, n, i = new Array(t.length), r = 0; r < t.length; r++)i[r] = (e = t[r], n = void 0, (n = e.constructor) === Array ? e.slice() : new n(e));
    return i;
}
function F() {
    return [
        1 / 0,
        -1 / 0
    ];
}
B.type = "list";
B.hasItemOption = !0;
B.getDimension = function(t) {
    return "number" != typeof t && (isNaN(t) || this._dimensionInfos.hasOwnProperty(t)) || (t = this.dimensions[t]), t;
};
B.getDimensionInfo = function(t) {
    return this._dimensionInfos[this.getDimension(t)];
};
B.getDimensionsOnCoord = function() {
    return this._dimensionsSummary.dataDimsOnCoord.slice();
};
B.mapDimension = function(t, e) {
    var n = this._dimensionsSummary;
    if (null == e) return n.encodeFirstDimNotExtra[t];
    var i = n.encode[t];
    return !0 === e ? (i || []).slice() : i && i[e];
};
B.initData = function(t, e, n) {
    (o.isInstance(t) || i.isArrayLike(t)) && (t = new c(t, this.dimensions.length));
    this._rawData = t;
    this._storage = {};
    this._indices = null;
    this._nameList = e || [];
    this._idList = [];
    this._nameRepeatCount = {};
    n || (this.hasItemOption = !1);
    this.defaultDimValueGetter = l[this._rawData.getSource().sourceFormat];
    this._dimValueGetter = n = n || this.defaultDimValueGetter;
    this._dimValueGetterArrayRows = l.arrayRows;
    this._rawExtent = {};
    this._initDataFromProvider(0, t.count());
    t.pure && (this.hasItemOption = !1);
};
B.getProvider = function() {
    return this._rawData;
};
B.appendData = function(t) {
    var e = this._rawData, n = this.count();
    e.appendData(t);
    var i = e.count();
    e.persistent || (i += n);
    this._initDataFromProvider(n, i);
};
B.appendValues = function(t, e) {
    for(var n = this._chunkSize, i = this._storage, r = this.dimensions, a = r.length, o = this._rawExtent, s = this.count(), l = s + Math.max(t.length, e ? e.length : 0), c = this._chunkCount, u = 0; u < a; u++){
        o[v = r[u]] || (o[v] = F());
        i[v] || (i[v] = []);
        C(i, this._dimensionInfos[v], n, c, l);
        this._chunkCount = i[v].length;
    }
    for(var A = new Array(a), h = s; h < l; h++){
        for(var d = h - s, f = Math.floor(h / n), p = h % n, g = 0; g < a; g++){
            var v = r[g], m = this._dimValueGetterArrayRows(t[d] || A, v, d, g);
            i[v][f][p] = m;
            var y = o[v];
            m < y[0] && (y[0] = m);
            m > y[1] && (y[1] = m);
        }
        e && (this._nameList[h] = e[d]);
    }
    this._rawCount = this._count = l;
    this._extent = {};
    _(this);
};
B._initDataFromProvider = function(t, e) {
    if (!(t >= e)) {
        for(var n, i = this._chunkSize, r = this._rawData, a = this._storage, o = this.dimensions, s = o.length, l = this._dimensionInfos, c = this._nameList, u = this._idList, A = this._rawExtent, h = this._nameRepeatCount = {}, d = this._chunkCount, f = 0; f < s; f++){
            A[b = o[f]] || (A[b] = F());
            var p = l[b];
            0 === p.otherDims.itemName && (n = this._nameDimIdx = f);
            0 === p.otherDims.itemId && (this._idDimIdx = f);
            a[b] || (a[b] = []);
            C(a, p, i, d, e);
            this._chunkCount = a[b].length;
        }
        for(var g = new Array(s), v = t; v < e; v++){
            g = r.getItem(v, g);
            for(var m = Math.floor(v / i), y = v % i, w = 0; w < s; w++){
                var b, x = a[b = o[w]][m], B = this._dimValueGetter(g, b, v, w);
                x[y] = B;
                var S = A[b];
                B < S[0] && (S[0] = B);
                B > S[1] && (S[1] = B);
            }
            if (!r.pure) {
                var k = c[v];
                if (g && null == k) {
                    if (null != g.name) c[v] = k = g.name;
                    else if (null != n) {
                        var I = o[n], L = a[I][m];
                        if (L) {
                            k = L[y];
                            var M = l[I].ordinalMeta;
                            M && M.categories.length && (k = M.categories[k]);
                        }
                    }
                }
                var T = null == g ? null : g.id;
                null == T && null != k && (h[k] = h[k] || 0, T = k, h[k] > 0 && (T += "__ec__" + h[k]), h[k]++);
                null != T && (u[v] = T);
            }
        }
        !r.persistent && r.clean && r.clean();
        this._rawCount = this._count = e;
        this._extent = {};
        _(this);
    }
};
B.count = function() {
    return this._count;
};
B.getIndices = function() {
    var t = this._indices;
    if (t) {
        var e = t.constructor, n = this._count;
        if (e === Array) {
            r = new e(n);
            for(var i = 0; i < n; i++)r[i] = t[i];
        } else r = new e(t.buffer, 0, n);
    } else {
        var r = new (e = m(this))(this.count());
        for(i = 0; i < r.length; i++)r[i] = i;
    }
    return r;
};
B.get = function(t, e) {
    if (!(e >= 0 && e < this._count)) return NaN;
    var n = this._storage;
    if (!n[t]) return NaN;
    e = this.getRawIndex(e);
    var i = Math.floor(e / this._chunkSize), r = e % this._chunkSize;
    return n[t][i][r];
};
B.getByRawIndex = function(t, e) {
    if (!(e >= 0 && e < this._rawCount)) return NaN;
    var n = this._storage[t];
    if (!n) return NaN;
    var i = Math.floor(e / this._chunkSize), r = e % this._chunkSize;
    return n[i][r];
};
B._getFast = function(t, e) {
    var n = Math.floor(e / this._chunkSize), i = e % this._chunkSize;
    return this._storage[t][n][i];
};
B.getValues = function(t, e) {
    var n = [];
    i.isArray(t) || (e = t, t = this.dimensions);
    for(var r = 0, a = t.length; r < a; r++)n.push(this.get(t[r], e));
    return n;
};
B.hasValue = function(t) {
    for(var e = this._dimensionsSummary.dataDimsOnCoord, n = 0, i = e.length; n < i; n++)if (isNaN(this.get(e[n], t))) return !1;
    return !0;
};
B.getDataExtent = function(t) {
    t = this.getDimension(t);
    var e = this._storage[t], n = F();
    if (!e) return n;
    var i, r = this.count();
    if (!this._indices) return this._rawExtent[t].slice();
    if (i = this._extent[t]) return i.slice();
    for(var a = (i = n)[0], o = i[1], s = 0; s < r; s++){
        var l = this._getFast(t, this.getRawIndex(s));
        l < a && (a = l);
        l > o && (o = l);
    }
    return i = [
        a,
        o
    ], this._extent[t] = i, i;
};
B.getApproximateExtent = function(t) {
    return t = this.getDimension(t), this._approximateExtent[t] || this.getDataExtent(t);
};
B.setApproximateExtent = function(t, e) {
    e = this.getDimension(e);
    this._approximateExtent[e] = t.slice();
};
B.getCalculationInfo = function(t) {
    return this._calculationInfo[t];
};
B.setCalculationInfo = function(t, e) {
    h(t) ? i.extend(this._calculationInfo, t) : this._calculationInfo[t] = e;
};
B.getSum = function(t) {
    var e = 0;
    if (this._storage[t]) for(var n = 0, i = this.count(); n < i; n++){
        var r = this.get(t, n);
        isNaN(r) || (e += r);
    }
    return e;
};
B.getMedian = function(t) {
    var e = [];
    this.each(t, function(t, n) {
        isNaN(t) || e.push(t);
    });
    var n = [].concat(e).sort(function(t, e) {
        return t - e;
    }), i = this.count();
    return 0 === i ? 0 : i % 2 == 1 ? n[(i - 1) / 2] : (n[i / 2] + n[i / 2 - 1]) / 2;
};
B.rawIndexOf = function(t, e) {
    var n = (t && this._invertedIndicesMap[t])[e];
    return null == n || isNaN(n) ? -1 : n;
};
B.indexOfName = function(t) {
    for(var e = 0, n = this.count(); e < n; e++)if (this.getName(e) === t) return e;
    return -1;
};
B.indexOfRawIndex = function(t) {
    if (t >= this._rawCount || t < 0) return -1;
    if (!this._indices) return t;
    var e = this._indices, n = e[t];
    if (null != n && n < this._count && n === t) return t;
    for(var i = 0, r = this._count - 1; i <= r;){
        var a = (i + r) / 2 | 0;
        if (e[a] < t) i = a + 1;
        else {
            if (!(e[a] > t)) return a;
            r = a - 1;
        }
    }
    return -1;
};
B.indicesOfNearest = function(t, e, n) {
    var i = [];
    if (!this._storage[t]) return i;
    null == n && (n = 1 / 0);
    for(var r = 1 / 0, a = -1, o = 0, s = 0, l = this.count(); s < l; s++){
        var c = e - this.get(t, s), u = Math.abs(c);
        u <= n && ((u < r || u === r && c >= 0 && a < 0) && (r = u, a = c, o = 0), c === a && (i[o++] = s));
    }
    return i.length = o, i;
};
B.getRawIndex = k;
B.getRawDataItem = function(t) {
    if (this._rawData.persistent) return this._rawData.getItem(this.getRawIndex(t));
    for(var e = [], n = 0; n < this.dimensions.length; n++){
        var i = this.dimensions[n];
        e.push(this.get(i, t));
    }
    return e;
};
B.getName = function(t) {
    var e = this.getRawIndex(t);
    return this._nameList[e] || S(this, this._nameDimIdx, e) || "";
};
B.getId = function(t) {
    return L(this, this.getRawIndex(t));
};
B.each = function(t, e, n, r) {
    "use strict";
    if (this._count) {
        "function" == typeof t && (r = n, n = e, e = t, t = []);
        n = n || r || this;
        for(var a = (t = i.map(M(t), this.getDimension, this)).length, o = 0; o < this.count(); o++)switch(a){
            case 0:
                e.call(n, o);
                break;
            case 1:
                e.call(n, this.get(t[0], o), o);
                break;
            case 2:
                e.call(n, this.get(t[0], o), this.get(t[1], o), o);
                break;
            default:
                for(var s = 0, l = []; s < a; s++)l[s] = this.get(t[s], o);
                l[s] = o;
                e.apply(n, l);
        }
    }
};
B.filterSelf = function(t, e, n, r) {
    "use strict";
    if (this._count) {
        "function" == typeof t && (r = n, n = e, e = t, t = []);
        n = n || r || this;
        t = i.map(M(t), this.getDimension, this);
        for(var a = this.count(), o = new (m(this))(a), s = [], l = t.length, c = 0, u = t[0], A = 0; A < a; A++){
            var h, d = this.getRawIndex(A);
            if (0 === l) h = e.call(n, A);
            else if (1 === l) {
                var f = this._getFast(u, d);
                h = e.call(n, f, A);
            } else {
                for(var p = 0; p < l; p++)s[p] = this._getFast(u, d);
                s[p] = A;
                h = e.apply(n, s);
            }
            h && (o[c++] = d);
        }
        return c < a && (this._indices = o), this._count = c, this._extent = {}, this.getRawIndex = this._indices ? I : k, this;
    }
};
B.selectRange = function(t) {
    "use strict";
    if (this._count) {
        var e = [];
        for(var n in t)t.hasOwnProperty(n) && e.push(n);
        var i = e.length;
        if (i) {
            var r = this.count(), a = new (m(this))(r), o = 0, s = e[0], l = t[s][0], c = t[s][1], u = !1;
            if (!this._indices) {
                var A = 0;
                if (1 === i) {
                    for(var h = this._storage[e[0]], d = 0; d < this._chunkCount; d++)for(var f = h[d], p = Math.min(this._count - d * this._chunkSize, this._chunkSize), g = 0; g < p; g++){
                        ((x = f[g]) >= l && x <= c || isNaN(x)) && (a[o++] = A);
                        A++;
                    }
                    u = !0;
                } else if (2 === i) {
                    h = this._storage[s];
                    var v = this._storage[e[1]], y = t[e[1]][0], w = t[e[1]][1];
                    for(d = 0; d < this._chunkCount; d++){
                        f = h[d];
                        var b = v[d];
                        for(p = Math.min(this._count - d * this._chunkSize, this._chunkSize), g = 0; g < p; g++){
                            var x = f[g], B = b[g];
                            (x >= l && x <= c || isNaN(x)) && (B >= y && B <= w || isNaN(B)) && (a[o++] = A);
                            A++;
                        }
                    }
                    u = !0;
                }
            }
            if (!u) if (1 === i) for(g = 0; g < r; g++){
                var C = this.getRawIndex(g);
                ((x = this._getFast(s, C)) >= l && x <= c || isNaN(x)) && (a[o++] = C);
            }
            else for(g = 0; g < r; g++){
                var _ = !0;
                for(C = this.getRawIndex(g), d = 0; d < i; d++){
                    var S = e[d];
                    ((x = this._getFast(n, C)) < t[S][0] || x > t[S][1]) && (_ = !1);
                }
                _ && (a[o++] = this.getRawIndex(g));
            }
            return o < r && (this._indices = a), this._count = o, this._extent = {}, this.getRawIndex = this._indices ? I : k, this;
        }
    }
};
B.mapArray = function(t, e, n, i) {
    "use strict";
    "function" == typeof t && (i = n, n = e, e = t, t = []);
    n = n || i || this;
    var r = [];
    return this.each(t, function() {
        r.push(e && e.apply(this, arguments));
    }, n), r;
};
B.map = function(t, e, n, r) {
    "use strict";
    n = n || r || this;
    var a = T(this, t = i.map(M(t), this.getDimension, this));
    a._indices = this._indices;
    a.getRawIndex = a._indices ? I : k;
    for(var o = a._storage, s = [], l = this._chunkSize, c = t.length, u = this.count(), A = [], h = a._rawExtent, d = 0; d < u; d++){
        for(var f = 0; f < c; f++)A[f] = this.get(t[f], d);
        A[c] = d;
        var p = e && e.apply(n, A);
        if (null != p) {
            "object" != typeof p && (s[0] = p, p = s);
            for(var g = this.getRawIndex(d), v = Math.floor(g / l), m = g % l, y = 0; y < p.length; y++){
                var w = t[y], b = p[y], x = h[w], B = o[w];
                B && (B[v][m] = b);
                b < x[0] && (x[0] = b);
                b > x[1] && (x[1] = b);
            }
        }
    }
    return a;
};
B.downSample = function(t, e, n, i) {
    for(var r = T(this, [
        t
    ]), a = r._storage, o = [], s = Math.floor(1 / e), l = a[t], c = this.count(), u = this._chunkSize, A = r._rawExtent[t], h = new (m(this))(c), d = 0, f = 0; f < c; f += s){
        s > c - f && (s = c - f, o.length = s);
        for(var p = 0; p < s; p++){
            var g = this.getRawIndex(f + p), v = Math.floor(g / u), y = g % u;
            o[p] = l[v][y];
        }
        var w = n(o), b = this.getRawIndex(Math.min(f + i(o, w) || 0, c - 1)), x = b % u;
        l[Math.floor(b / u)][x] = w;
        w < A[0] && (A[0] = w);
        w > A[1] && (A[1] = w);
        h[d++] = b;
    }
    return r._count = d, r._indices = h, r.getRawIndex = I, r;
};
B.getItemModel = function(t) {
    var e = this.hostModel;
    return new r(this.getRawDataItem(t), e, e && e.ecModel);
};
B.diff = function(t) {
    var e = this;
    return new a(t ? t.getIndices() : [], this.getIndices(), function(e) {
        return L(t, e);
    }, function(t) {
        return L(e, t);
    });
};
B.getVisual = function(t) {
    var e = this._visual;
    return e && e[t];
};
B.setVisual = function(t, e) {
    if (h(t)) for(var n in t)t.hasOwnProperty(n) && this.setVisual(n, t[n]);
    else this._visual = this._visual || {}, this._visual[t] = e;
};
B.setLayout = function(t, e) {
    if (h(t)) for(var n in t)t.hasOwnProperty(n) && this.setLayout(n, t[n]);
    else this._layout[t] = e;
};
B.getLayout = function(t) {
    return this._layout[t];
};
B.getItemLayout = function(t) {
    return this._itemLayouts[t];
};
B.setItemLayout = function(t, e, n) {
    this._itemLayouts[t] = n ? i.extend(this._itemLayouts[t] || {}, e) : e;
};
B.clearItemLayouts = function() {
    this._itemLayouts.length = 0;
};
B.getItemVisual = function(t, e, n) {
    var i = this._itemVisuals[t], r = i && i[e];
    return null != r || n ? r : this.getVisual(e);
};
B.setItemVisual = function(t, e, n) {
    var i = this._itemVisuals[t] || {}, r = this.hasItemVisual;
    if (this._itemVisuals[t] = i, h(e)) for(var a in e)e.hasOwnProperty(a) && (i[a] = e[a], r[a] = !0);
    else i[e] = n, r[e] = !0;
};
B.clearAllVisual = function() {
    this._visual = {};
    this._itemVisuals = [];
    this.hasItemVisual = {};
};
var E = function(t) {
    t.seriesIndex = this.seriesIndex;
    t.dataIndex = this.dataIndex;
    t.dataType = this.dataType;
};
B.setItemGraphicEl = function(t, e) {
    var n = this.hostModel;
    e && (e.dataIndex = t, e.dataType = this.dataType, e.seriesIndex = n && n.seriesIndex, "group" === e.type && e.traverse(E, e));
    this._graphicEls[t] = e;
};
B.getItemGraphicEl = function(t) {
    return this._graphicEls[t];
};
B.eachItemGraphicEl = function(t, e) {
    i.each(this._graphicEls, function(n, i) {
        n && t && t.call(e, n, i);
    });
};
B.cloneShallow = function(t) {
    if (!t) {
        var e = i.map(this.dimensions, this.getDimensionInfo, this);
        t = new x(e, this.hostModel);
    }
    if (t._storage = this._storage, b(t, this), this._indices) {
        var n = this._indices.constructor;
        t._indices = new n(this._indices);
    } else t._indices = null;
    return t.getRawIndex = t._indices ? I : k, t;
};
B.wrapMethod = function(t, e) {
    var n = this[t];
    "function" == typeof n && (this.__wrappedMethods = this.__wrappedMethods || [], this.__wrappedMethods.push(t), this[t] = function() {
        var t = n.apply(this, arguments);
        return e.apply(this, [
            t
        ].concat(i.slice(arguments)));
    });
};
B.TRANSFERABLE_METHODS = [
    "cloneShallow",
    "downSample",
    "map"
];
B.CHANGABLE_METHODS = [
    "filterSelf",
    "selectRange"
];
var O = x;
module.exports = O;
