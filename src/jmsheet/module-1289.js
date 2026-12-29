require("./module-51.js").__DEV__;
var i = require("./module-3.js"), r = require("./module-553.js"), a = require("./module-179.js"), o = require("./module-554.js"), s = require("./module-38.js").reformIntervals, l = r.extend({
    type: "visualMap.piecewise",
    defaultOption: {
        selected: null,
        minOpen: !1,
        maxOpen: !1,
        align: "auto",
        itemWidth: 20,
        itemHeight: 14,
        itemSymbol: "roundRect",
        pieceList: null,
        categories: null,
        splitNumber: 5,
        selectedMode: "multiple",
        itemGap: 10,
        hoverLink: !0,
        showLabel: null
    },
    optionUpdated: function(t, e) {
        l.superApply(this, "optionUpdated", arguments);
        this._pieceList = [];
        this.resetExtent();
        var n = this._mode = this._determineMode();
        c[this._mode].call(this);
        this._resetSelected(t, e);
        var r = this.option.categories;
        this.resetVisual(function(t, e) {
            "categories" === n ? (t.mappingMethod = "category", t.categories = i.clone(r)) : (t.dataExtent = this.getExtent(), t.mappingMethod = "piecewise", t.pieceList = i.map(this._pieceList, function(t) {
                t = i.clone(t);
                return "inRange" !== e && (t.visual = null), t;
            }));
        });
    },
    completeVisualOption: function() {
        var t = this.option, e = {}, n = a.listVisualTypes(), s = this.isCategory();
        function l(t, e, n) {
            return t && t[e] && (i.isObject(t[e]) ? t[e].hasOwnProperty(n) : t[e] === n);
        }
        i.each(t.pieces, function(t) {
            i.each(n, function(n) {
                t.hasOwnProperty(n) && (e[n] = 1);
            });
        });
        i.each(e, function(e, n) {
            var r = 0;
            i.each(this.stateList, function(e) {
                r |= l(t, e, n) || l(t.target, e, n);
            }, this);
            !r && i.each(this.stateList, function(e) {
                (t[e] || (t[e] = {}))[n] = o.get(n, "inRange" === e ? "active" : "inactive", s);
            });
        }, this);
        r.prototype.completeVisualOption.apply(this, arguments);
    },
    _resetSelected: function(t, e) {
        var n = this.option, r = this._pieceList, a = (e ? n : t).selected || {};
        if (n.selected = a, i.each(r, function(t, e) {
            var n = this.getSelectedMapKey(t);
            a.hasOwnProperty(n) || (a[n] = !0);
        }, this), "single" === n.selectedMode) {
            var o = !1;
            i.each(r, function(t, e) {
                var n = this.getSelectedMapKey(t);
                a[n] && (o ? a[n] = !1 : o = !0);
            }, this);
        }
    },
    getSelectedMapKey: function(t) {
        return "categories" === this._mode ? t.value + "" : t.index + "";
    },
    getPieceList: function() {
        return this._pieceList;
    },
    _determineMode: function() {
        var t = this.option;
        return t.pieces && t.pieces.length > 0 ? "pieces" : this.option.categories ? "categories" : "splitNumber";
    },
    setSelected: function(t) {
        this.option.selected = i.clone(t);
    },
    getValueState: function(t) {
        var e = a.findPieceIndex(t, this._pieceList);
        return null != e && this.option.selected[this.getSelectedMapKey(this._pieceList[e])] ? "inRange" : "outOfRange";
    },
    findTargetDataIndices: function(t) {
        var e = [];
        return this.eachTargetSeries(function(n) {
            var i = [], r = n.getData();
            r.each(this.getDataDimension(r), function(e, n) {
                a.findPieceIndex(e, this._pieceList) === t && i.push(n);
            }, this);
            e.push({
                seriesId: n.id,
                dataIndex: i
            });
        }, this), e;
    },
    getRepresentValue: function(t) {
        var e;
        if (this.isCategory()) e = t.value;
        else if (null != t.value) e = t.value;
        else {
            var n = t.interval || [];
            e = n[0] === -1 / 0 && n[1] === 1 / 0 ? 0 : (n[0] + n[1]) / 2;
        }
        return e;
    },
    getVisualMeta: function(t) {
        if (!this.isCategory()) {
            var e = [], n = [], r = this, a = this._pieceList.slice();
            if (a.length) {
                var o = a[0].interval[0];
                o !== -1 / 0 && a.unshift({
                    interval: [
                        -1 / 0,
                        o
                    ]
                });
                (o = a[a.length - 1].interval[1]) !== 1 / 0 && a.push({
                    interval: [
                        o,
                        1 / 0
                    ]
                });
            } else a.push({
                interval: [
                    -1 / 0,
                    1 / 0
                ]
            });
            var s = -1 / 0;
            return i.each(a, function(t) {
                var e = t.interval;
                e && (e[0] > s && l([
                    s,
                    e[0]
                ], "outOfRange"), l(e.slice()), s = e[1]);
            }, this), {
                stops: e,
                outerColors: n
            };
        }
        function l(i, a) {
            var o = r.getRepresentValue({
                interval: i
            });
            a || (a = r.getValueState(o));
            var s = t(o, a);
            i[0] === -1 / 0 ? n[0] = s : i[1] === 1 / 0 ? n[1] = s : e.push({
                value: i[0],
                color: s
            }, {
                value: i[1],
                color: s
            });
        }
    }
}), c = {
    splitNumber: function() {
        var t = this.option, e = this._pieceList, n = Math.min(t.precision, 20), r = this.getExtent(), a = t.splitNumber;
        a = Math.max(parseInt(a, 10), 1);
        t.splitNumber = a;
        for(var o = (r[1] - r[0]) / a; +o.toFixed(n) !== o && n < 5;)n++;
        t.precision = n;
        o = +o.toFixed(n);
        t.minOpen && e.push({
            interval: [
                -1 / 0,
                r[0]
            ],
            close: [
                0,
                0
            ]
        });
        for(var l = 0, c = r[0]; l < a; c += o, l++){
            var u = l === a - 1 ? r[1] : c + o;
            e.push({
                interval: [
                    c,
                    u
                ],
                close: [
                    1,
                    1
                ]
            });
        }
        t.maxOpen && e.push({
            interval: [
                r[1],
                1 / 0
            ],
            close: [
                0,
                0
            ]
        });
        s(e);
        i.each(e, function(t, e) {
            t.index = e;
            t.text = this.formatValueText(t.interval);
        }, this);
    },
    categories: function() {
        var t = this.option;
        i.each(t.categories, function(t) {
            this._pieceList.push({
                text: this.formatValueText(t, !0),
                value: t
            });
        }, this);
        u(t, this._pieceList);
    },
    pieces: function() {
        var t = this.option, e = this._pieceList;
        i.each(t.pieces, function(t, n) {
            i.isObject(t) || (t = {
                value: t
            });
            var r = {
                text: "",
                index: n
            };
            if (null != t.label && (r.text = t.label), t.hasOwnProperty("value")) {
                var o = r.value = t.value;
                r.interval = [
                    o,
                    o
                ];
                r.close = [
                    1,
                    1
                ];
            } else {
                for(var s = r.interval = [], l = r.close = [
                    0,
                    0
                ], c = [
                    1,
                    0,
                    1
                ], u = [
                    -1 / 0,
                    1 / 0
                ], A = [], h = 0; h < 2; h++){
                    for(var d = [
                        [
                            "gte",
                            "gt",
                            "min"
                        ],
                        [
                            "lte",
                            "lt",
                            "max"
                        ]
                    ][h], f = 0; f < 3 && null == s[h]; f++)s[h] = t[d[f]], l[h] = c[f], A[h] = 2 === f;
                    null == s[h] && (s[h] = u[h]);
                }
                A[0] && s[1] === 1 / 0 && (l[0] = 0);
                A[1] && s[0] === -1 / 0 && (l[1] = 0);
                s[0] === s[1] && l[0] && l[1] && (r.value = s[0]);
            }
            r.visual = a.retrieveVisuals(t);
            e.push(r);
        }, this);
        u(t, e);
        s(e);
        i.each(e, function(t) {
            var e = t.close, n = [
                [
                    "<",
                    "≤"
                ][e[1]],
                [
                    ">",
                    "≥"
                ][e[0]]
            ];
            t.text = t.text || this.formatValueText(null != t.value ? t.value : t.interval, !1, n);
        }, this);
    }
};
function u(t, e) {
    var n = t.inverse;
    ("vertical" === t.orient ? !n : n) && e.reverse();
}
var A = l;
module.exports = A;
