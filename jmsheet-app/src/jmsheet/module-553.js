var i = require("./module-23.js"), r = require("./module-3.js"), a = require("./module-74.js"), o = require("./module-554.js"), s = require("./module-179.js"), l = require("./module-299.js"), c = require("./module-47.js"), u = require("./module-38.js"), A = s.mapVisual, h = s.eachVisual, d = r.isArray, f = r.each, p = u.asc, g = u.linearMap, v = r.noop, m = i.extendComponentModel({
    type: "visualMap",
    dependencies: [
        "series"
    ],
    stateList: [
        "inRange",
        "outOfRange"
    ],
    replacableOptionKeys: [
        "inRange",
        "outOfRange",
        "target",
        "controller",
        "color"
    ],
    dataBound: [
        -1 / 0,
        1 / 0
    ],
    layoutMode: {
        type: "box",
        ignoreSize: !0
    },
    defaultOption: {
        show: !0,
        zlevel: 0,
        z: 4,
        seriesIndex: "all",
        min: 0,
        max: 200,
        dimension: null,
        inRange: null,
        outOfRange: null,
        left: 0,
        right: null,
        top: null,
        bottom: 0,
        itemWidth: null,
        itemHeight: null,
        inverse: !1,
        orient: "vertical",
        backgroundColor: "rgba(0,0,0,0)",
        borderColor: "#ccc",
        contentColor: "#5793f3",
        inactiveColor: "#aaa",
        borderWidth: 0,
        padding: 5,
        textGap: 10,
        precision: 0,
        color: null,
        formatter: null,
        text: null,
        textStyle: {
            color: "#333"
        }
    },
    init: function(t, e, n) {
        this._dataExtent;
        this.targetVisuals = {};
        this.controllerVisuals = {};
        this.textStyleModel;
        this.itemSize;
        this.mergeDefaultAndTheme(t, n);
    },
    optionUpdated: function(t, e) {
        var n = this.option;
        a.canvasSupported || (n.realtime = !1);
        !e && l.replaceVisualOption(n, t, this.replacableOptionKeys);
        this.textStyleModel = this.getModel("textStyle");
        this.resetItemSize();
        this.completeVisualOption();
    },
    resetVisual: function(t) {
        var e = this.stateList;
        t = r.bind(t, this);
        this.controllerVisuals = l.createVisualMappings(this.option.controller, e, t);
        this.targetVisuals = l.createVisualMappings(this.option.target, e, t);
    },
    getTargetSeriesIndices: function() {
        var t = this.option.seriesIndex, e = [];
        return null == t || "all" === t ? this.ecModel.eachSeries(function(t, n) {
            e.push(n);
        }) : e = c.normalizeToArray(t), e;
    },
    eachTargetSeries: function(t, e) {
        r.each(this.getTargetSeriesIndices(), function(n) {
            t.call(e, this.ecModel.getSeriesByIndex(n));
        }, this);
    },
    isTargetSeries: function(t) {
        var e = !1;
        return this.eachTargetSeries(function(n) {
            n === t && (e = !0);
        }), e;
    },
    formatValueText: function(t, e, n) {
        var i, a, o = this.option, s = o.precision, l = this.dataBound, c = o.formatter;
        return n = n || [
            "<",
            ">"
        ], r.isArray(t) && (t = t.slice(), i = !0), a = e ? t : i ? [
            u(t[0]),
            u(t[1])
        ] : u(t), r.isString(c) ? c.replace("{value}", i ? a[0] : a).replace("{value2}", i ? a[1] : a) : r.isFunction(c) ? i ? c(t[0], t[1]) : c(t) : i ? t[0] === l[0] ? n[0] + " " + a[1] : t[1] === l[1] ? n[1] + " " + a[0] : a[0] + " - " + a[1] : a;
        function u(t) {
            return t === l[0] ? "min" : t === l[1] ? "max" : (+t).toFixed(Math.min(s, 20));
        }
    },
    resetExtent: function() {
        var t = this.option, e = p([
            t.min,
            t.max
        ]);
        this._dataExtent = e;
    },
    getDataDimension: function(t) {
        var e = this.option.dimension, n = t.dimensions;
        if (null != e || n.length) {
            if (null != e) return t.getDimension(e);
            for(var i = t.dimensions, r = i.length - 1; r >= 0; r--){
                var a = i[r];
                if (!t.getDimensionInfo(a).isCalculationCoord) return a;
            }
        }
    },
    getExtent: function() {
        return this._dataExtent.slice();
    },
    completeVisualOption: function() {
        var t = this.ecModel, e = this.option, n = {
            inRange: e.inRange,
            outOfRange: e.outOfRange
        }, i = e.target || (e.target = {}), a = e.controller || (e.controller = {});
        r.merge(i, n);
        r.merge(a, n);
        var l = this.isCategory();
        function c(n) {
            d(e.color) && !n.inRange && (n.inRange = {
                color: e.color.slice().reverse()
            });
            n.inRange = n.inRange || {
                color: t.get("gradientColor")
            };
            f(this.stateList, function(t) {
                var e = n[t];
                if (r.isString(e)) {
                    var i = o.get(e, "active", l);
                    i ? (n[t] = {}, n[t][e] = i) : delete n[t];
                }
            }, this);
        }
        c.call(this, i);
        c.call(this, a);
        (function(t, e, n) {
            var i = t[e], r = t[n];
            i && !r && (r = t[n] = {}, f(i, function(t, e) {
                if (s.isValidType(e)) {
                    var n = o.get(e, "inactive", l);
                    null != n && (r[e] = n, "color" !== e || r.hasOwnProperty("opacity") || r.hasOwnProperty("colorAlpha") || (r.opacity = [
                        0,
                        0
                    ]));
                }
            }));
        }).call(this, i, "inRange", "outOfRange");
        (function(t) {
            var e = (t.inRange || {}).symbol || (t.outOfRange || {}).symbol, n = (t.inRange || {}).symbolSize || (t.outOfRange || {}).symbolSize, i = this.get("inactiveColor");
            f(this.stateList, function(a) {
                var o = this.itemSize, s = t[a];
                s || (s = t[a] = {
                    color: l ? i : [
                        i
                    ]
                });
                null == s.symbol && (s.symbol = e && r.clone(e) || (l ? "roundRect" : [
                    "roundRect"
                ]));
                null == s.symbolSize && (s.symbolSize = n && r.clone(n) || (l ? o[0] : [
                    o[0],
                    o[0]
                ]));
                s.symbol = A(s.symbol, function(t) {
                    return "none" === t || "square" === t ? "roundRect" : t;
                });
                var c = s.symbolSize;
                if (null != c) {
                    var u = -1 / 0;
                    h(c, function(t) {
                        t > u && (u = t);
                    });
                    s.symbolSize = A(c, function(t) {
                        return g(t, [
                            0,
                            u
                        ], [
                            0,
                            o[0]
                        ], !0);
                    });
                }
            }, this);
        }).call(this, a);
    },
    resetItemSize: function() {
        this.itemSize = [
            parseFloat(this.get("itemWidth")),
            parseFloat(this.get("itemHeight"))
        ];
    },
    isCategory: function() {
        return !!this.option.categories;
    },
    setSelected: v,
    getValueState: v,
    getVisualMeta: v
});
module.exports = m;
