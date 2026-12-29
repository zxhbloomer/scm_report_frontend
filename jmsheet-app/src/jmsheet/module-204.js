require("./module-51.js").__DEV__;
var i = require("./module-23.js"), r = require("./module-3.js"), a = require("./module-74.js"), o = require("./module-47.js"), s = require("./module-375.js"), l = require("./module-1239.js"), c = r.each, u = s.eachAxisDim;
function A(t) {
    var e = {};
    return c([
        "start",
        "end",
        "startValue",
        "endValue",
        "throttle"
    ], function(n) {
        t.hasOwnProperty(n) && (e[n] = t[n]);
    }), e;
}
function h(t, e) {
    var n = t._rangePropMode, i = t.get("rangeMode");
    c([
        [
            "start",
            "startValue"
        ],
        [
            "end",
            "endValue"
        ]
    ], function(t, r) {
        var a = null != e[t[0]], o = null != e[t[1]];
        a && !o ? n[r] = "percent" : !a && o ? n[r] = "value" : i ? n[r] = i[r] : a && (n[r] = "percent");
    });
}
var d = i.extendComponentModel({
    type: "dataZoom",
    dependencies: [
        "xAxis",
        "yAxis",
        "zAxis",
        "radiusAxis",
        "angleAxis",
        "singleAxis",
        "series"
    ],
    defaultOption: {
        zlevel: 0,
        z: 4,
        orient: null,
        xAxisIndex: null,
        yAxisIndex: null,
        filterMode: "filter",
        throttle: null,
        start: 0,
        end: 100,
        startValue: null,
        endValue: null,
        minSpan: null,
        maxSpan: null,
        minValueSpan: null,
        maxValueSpan: null,
        rangeMode: null
    },
    init: function(t, e, n) {
        this._dataIntervalByAxis = {};
        this._dataInfo = {};
        this._axisProxies = {};
        this.textStyleModel;
        this._autoThrottle = !0;
        this._rangePropMode = [
            "percent",
            "percent"
        ];
        var i = A(t);
        this.settledOption = i;
        this.mergeDefaultAndTheme(t, n);
        this.doInit(i);
    },
    mergeOption: function(t) {
        var e = A(t);
        r.merge(this.option, t, !0);
        r.merge(this.settledOption, e, !0);
        this.doInit(e);
    },
    doInit: function(t) {
        var e = this.option;
        a.canvasSupported || (e.realtime = !1);
        this._setDefaultThrottle(t);
        h(this, t);
        var n = this.settledOption;
        c([
            [
                "start",
                "startValue"
            ],
            [
                "end",
                "endValue"
            ]
        ], function(t, i) {
            "value" === this._rangePropMode[i] && (e[t[0]] = n[t[0]] = null);
        }, this);
        this.textStyleModel = this.getModel("textStyle");
        this._resetTarget();
        this._giveAxisProxies();
    },
    _giveAxisProxies: function() {
        var t = this._axisProxies;
        this.eachTargetAxis(function(e, n, i, r) {
            var a = this.dependentModels[e.axis][n], o = a.__dzAxisProxy || (a.__dzAxisProxy = new l(e.name, n, this, r));
            t[e.name + "_" + n] = o;
        }, this);
    },
    _resetTarget: function() {
        var t = this.option, e = this._judgeAutoMode();
        u(function(e) {
            var n = e.axisIndex;
            t[n] = o.normalizeToArray(t[n]);
        }, this);
        "axisIndex" === e ? this._autoSetAxisIndex() : "orient" === e && this._autoSetOrient();
    },
    _judgeAutoMode: function() {
        var t = this.option, e = !1;
        u(function(n) {
            null != t[n.axisIndex] && (e = !0);
        }, this);
        var n = t.orient;
        return null == n && e ? "orient" : e ? void 0 : (null == n && (t.orient = "horizontal"), "axisIndex");
    },
    _autoSetAxisIndex: function() {
        var t = !0, e = this.get("orient", !0), n = this.option, i = this.dependentModels;
        if (t) {
            var a = "vertical" === e ? "y" : "x";
            i[a + "Axis"].length ? (n[a + "AxisIndex"] = [
                0
            ], t = !1) : c(i.singleAxis, function(i) {
                t && i.get("orient", !0) === e && (n.singleAxisIndex = [
                    i.componentIndex
                ], t = !1);
            });
        }
        t && u(function(e) {
            if (t) {
                var i = [], r = this.dependentModels[e.axis];
                if (r.length && !i.length) for(var a = 0, o = r.length; a < o; a++)"category" === r[a].get("type") && i.push(a);
                n[e.axisIndex] = i;
                i.length && (t = !1);
            }
        }, this);
        t && this.ecModel.eachSeries(function(t) {
            this._isSeriesHasAllAxesTypeOf(t, "value") && u(function(e) {
                var i = n[e.axisIndex], a = t.get(e.axisIndex), o = t.get(e.axisId);
                a = t.ecModel.queryComponents({
                    mainType: e.axis,
                    index: a,
                    id: o
                })[0].componentIndex;
                r.indexOf(i, a) < 0 && i.push(a);
            });
        }, this);
    },
    _autoSetOrient: function() {
        var t;
        this.eachTargetAxis(function(e) {
            !t && (t = e.name);
        }, this);
        this.option.orient = "y" === t ? "vertical" : "horizontal";
    },
    _isSeriesHasAllAxesTypeOf: function(t, e) {
        var n = !0;
        return u(function(i) {
            var r = t.get(i.axisIndex), a = this.dependentModels[i.axis][r];
            a && a.get("type") === e || (n = !1);
        }, this), n;
    },
    _setDefaultThrottle: function(t) {
        if (t.hasOwnProperty("throttle") && (this._autoThrottle = !1), this._autoThrottle) {
            var e = this.ecModel.option;
            this.option.throttle = e.animation && e.animationDurationUpdate > 0 ? 100 : 20;
        }
    },
    getFirstTargetAxisModel: function() {
        var t;
        return u(function(e) {
            if (null == t) {
                var n = this.get(e.axisIndex);
                n.length && (t = this.dependentModels[e.axis][n[0]]);
            }
        }, this), t;
    },
    eachTargetAxis: function(t, e) {
        var n = this.ecModel;
        u(function(i) {
            c(this.get(i.axisIndex), function(r) {
                t.call(e, i, r, this, n);
            }, this);
        }, this);
    },
    getAxisProxy: function(t, e) {
        return this._axisProxies[t + "_" + e];
    },
    getAxisModel: function(t, e) {
        var n = this.getAxisProxy(t, e);
        return n && n.getAxisModel();
    },
    setRawRange: function(t) {
        var e = this.option, n = this.settledOption;
        c([
            [
                "start",
                "startValue"
            ],
            [
                "end",
                "endValue"
            ]
        ], function(i) {
            null == t[i[0]] && null == t[i[1]] || (e[i[0]] = n[i[0]] = t[i[0]], e[i[1]] = n[i[1]] = t[i[1]]);
        }, this);
        h(this, t);
    },
    setCalculatedRange: function(t) {
        var e = this.option;
        c([
            "start",
            "startValue",
            "end",
            "endValue"
        ], function(n) {
            e[n] = t[n];
        });
    },
    getPercentRange: function() {
        var t = this.findRepresentativeAxisProxy();
        if (t) return t.getDataPercentWindow();
    },
    getValueRange: function(t, e) {
        if (null != t || null != e) return this.getAxisProxy(t, e).getDataValueWindow();
        var n = this.findRepresentativeAxisProxy();
        return n ? n.getDataValueWindow() : void 0;
    },
    findRepresentativeAxisProxy: function(t) {
        if (t) return t.__dzAxisProxy;
        var e = this._axisProxies;
        for(var n in e)if (e.hasOwnProperty(n) && e[n].hostedBy(this)) return e[n];
        for(var n in e)if (e.hasOwnProperty(n) && !e[n].hostedBy(this)) return e[n];
    },
    getRangePropMode: function() {
        return this._rangePropMode.slice();
    }
});
module.exports = d;
