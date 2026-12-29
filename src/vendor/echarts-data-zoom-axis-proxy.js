import * as i from './zrender-util.js';
import * as r from './echarts-number-util.js';
import * as a from './echarts-axis-naming.js';
import o from './echarts-interval-extent-adjust.js';

// DataZoom axis proxy: compute, constrain, restore and apply value/percent windows.
const s = i.each;
const l = r.asc;
const c = function(t, e, n, i) {
    this._dimName = t;
    this._axisIndex = e;
    this._valueWindow;
    this._percentWindow;
    this._dataExtent;
    this._minMaxSpan;
    this.ecModel = i;
    this._dataZoomModel = n;
};
function u(t, e) {
    var n = t.getAxisModel(), i = t._percentWindow, a = t._valueWindow;
    if (i) {
        var o = r.getPixelPrecision(a, [
            0,
            500
        ]);
        o = Math.min(o, 20);
        var s = e || 0 === i[0] && 100 === i[1];
        n.setRange(s ? null : +a[0].toFixed(o), s ? null : +a[1].toFixed(o));
    }
}
c.prototype = {
    constructor: c,
    hostedBy: function(t) {
        return this._dataZoomModel === t;
    },
    getDataValueWindow: function() {
        return this._valueWindow.slice();
    },
    getDataPercentWindow: function() {
        return this._percentWindow.slice();
    },
    getTargetSeriesModels: function() {
        var t = [], e = this.ecModel;
        return e.eachSeries(function(n) {
            if (a.isCoordSupported(n.get("coordinateSystem"))) {
                var i = this._dimName, r = e.queryComponents({
                    mainType: i + "Axis",
                    index: n.get(i + "AxisIndex"),
                    id: n.get(i + "AxisId")
                })[0];
                this._axisIndex === (r && r.componentIndex) && t.push(n);
            }
        }, this), t;
    },
    getAxisModel: function() {
        return this.ecModel.getComponent(this._dimName + "Axis", this._axisIndex);
    },
    getOtherAxisModel: function() {
        var t, e, n, i = this._dimName, r = this.ecModel, a = this.getAxisModel();
        return "x" === i || "y" === i ? (e = "gridIndex", t = "x" === i ? "y" : "x") : (e = "polarIndex", t = "angle" === i ? "radius" : "angle"), r.eachComponent(t + "Axis", function(t) {
            (t.get(e) || 0) === (a.get(e) || 0) && (n = t);
        }), n;
    },
    getMinMaxSpan: function() {
        return i.clone(this._minMaxSpan);
    },
    calculateDataWindow: function(t) {
        var e, n = this._dataExtent, i = this.getAxisModel().axis.scale, a = this._dataZoomModel.getRangePropMode(), c = [
            0,
            100
        ], u = [], A = [];
        s([
            "start",
            "end"
        ], function(o, s) {
            var l = t[o], h = t[o + "Value"];
            "percent" === a[s] ? (null == l && (l = c[s]), h = i.parse(r.linearMap(l, c, n))) : (e = !0, h = null == h ? n[s] : i.parse(h), l = r.linearMap(h, n, c));
            A[s] = h;
            u[s] = l;
        });
        l(A);
        l(u);
        var h = this._minMaxSpan;
        function d(t, e, n, a, s) {
            var l = s ? "Span" : "ValueSpan";
            o(0, t, n, "all", h["min" + l], h["max" + l]);
            for(var c = 0; c < 2; c++)e[c] = r.linearMap(t[c], n, a, !0), s && (e[c] = i.parse(e[c]));
        }
        return e ? d(A, u, n, c, !1) : d(u, A, c, n, !0), {
            valueWindow: A,
            percentWindow: u
        };
    },
    reset: function(t) {
        if (t === this._dataZoomModel) {
            var e = this.getTargetSeriesModels();
            this._dataExtent = function(t, e, n) {
                var i = [
                    1 / 0,
                    -1 / 0
                ];
                s(n, function(t) {
                    var n = t.getData();
                    n && s(n.mapDimension(e, !0), function(t) {
                        var e = n.getApproximateExtent(t);
                        e[0] < i[0] && (i[0] = e[0]);
                        e[1] > i[1] && (i[1] = e[1]);
                    });
                });
                i[1] < i[0] && (i = [
                    NaN,
                    NaN
                ]);
                return function(t, e) {
                    var n = t.getAxisModel(), i = n.getMin(!0), r = "category" === n.get("type"), a = r && n.getCategories().length;
                    null != i && "dataMin" !== i && "function" != typeof i ? e[0] = i : r && (e[0] = a > 0 ? 0 : NaN);
                    var o = n.getMax(!0);
                    null != o && "dataMax" !== o && "function" != typeof o ? e[1] = o : r && (e[1] = a > 0 ? a - 1 : NaN);
                    n.get("scale", !0) || (e[0] > 0 && (e[0] = 0), e[1] < 0 && (e[1] = 0));
                }(t, i), i;
            }(this, this._dimName, e);
            (function(t) {
                var e = t._minMaxSpan = {}, n = t._dataZoomModel, i = t._dataExtent;
                s([
                    "min",
                    "max"
                ], function(a) {
                    var o = n.get(a + "Span"), s = n.get(a + "ValueSpan");
                    null != s && (s = t.getAxisModel().axis.scale.parse(s));
                    null != s ? o = r.linearMap(i[0] + s, i, [
                        0,
                        100
                    ], !0) : null != o && (s = r.linearMap(o, [
                        0,
                        100
                    ], i, !0) - i[0]);
                    e[a + "Span"] = o;
                    e[a + "ValueSpan"] = s;
                });
            })(this);
            var n = this.calculateDataWindow(t.settledOption);
            this._valueWindow = n.valueWindow;
            this._percentWindow = n.percentWindow;
            u(this);
        }
    },
    restore: function(t) {
        t === this._dataZoomModel && (this._valueWindow = this._percentWindow = null, u(this, !0));
    },
    filterData: function(t, e) {
        if (t === this._dataZoomModel) {
            var n = this._dimName, i = this.getTargetSeriesModels(), r = t.get("filterMode"), a = this._valueWindow;
            "none" !== r && s(i, function(t) {
                var e = t.getData(), i = e.mapDimension(n, !0);
                i.length && ("weakFilter" === r ? e.filterSelf(function(t) {
                    for(var n, r, o, s = 0; s < i.length; s++){
                        var l = e.get(i[s], t), c = !isNaN(l), u = l < a[0], A = l > a[1];
                        if (c && !u && !A) return !0;
                        c && (o = !0);
                        u && (n = !0);
                        A && (r = !0);
                    }
                    return o && n && r;
                }) : s(i, function(n) {
                    if ("empty" === r) t.setData(e = e.map(n, function(t) {
                        return function(t) {
                            return t >= a[0] && t <= a[1];
                        }(t) ? t : NaN;
                    }));
                    else {
                        var i = {};
                        i[n] = a;
                        e.selectRange(i);
                    }
                }), s(i, function(t) {
                    e.setApproximateExtent(a, t);
                }));
            });
        }
    }
};
var A = c;
export default A;
