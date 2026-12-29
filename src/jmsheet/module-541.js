require("./module-51.js").__DEV__;
var i = require("./module-3.js"), r = require("./module-32.js"), a = require("./module-47.js"), o = require("./module-530.js"), s = i.each, l = i.indexOf, c = i.curry, u = [
    "dataToPoint",
    "pointToData"
], A = [
    "grid",
    "xAxis",
    "yAxis",
    "geo",
    "graph",
    "polar",
    "radiusAxis",
    "angleAxis",
    "bmap"
];
function h(t, e, n) {
    var i = this._targetInfoList = [], r = {}, a = p(e, t);
    s(g, function(t, e) {
        (!n || !n.include || l(n.include, e) >= 0) && t(a, i, r);
    });
}
var d = h.prototype;
function f(t) {
    return t[0] > t[1] && t.reverse(), t;
}
function p(t, e) {
    return a.parseFinder(t, e, {
        includeMainTypes: A
    });
}
d.setOutputRanges = function(t, e) {
    this.matchOutputRanges(t, e, function(t, e, n) {
        if ((t.coordRanges || (t.coordRanges = [])).push(e), !t.coordRange) {
            t.coordRange = e;
            var i = y[t.brushType](0, n, e);
            t.__rangeOffset = {
                offset: b[t.brushType](i.values, t.range, [
                    1,
                    1
                ]),
                xyMinMax: i.xyMinMax
            };
        }
    });
};
d.matchOutputRanges = function(t, e, n) {
    s(t, function(t) {
        var r = this.findTargetInfo(t, e);
        r && !0 !== r && i.each(r.coordSyses, function(i) {
            var r = y[t.brushType](1, i, t.range);
            n(t, r.values, i, e);
        });
    }, this);
};
d.setInputRanges = function(t, e) {
    s(t, function(t) {
        var n, i, r, a, o, s = this.findTargetInfo(t, e);
        if (t.range = t.range || [], s && !0 !== s) {
            t.panelId = s.panelId;
            var l = y[t.brushType](0, s.coordSys, t.coordRange), c = t.__rangeOffset;
            t.range = c ? b[t.brushType](l.values, c.offset, (n = l.xyMinMax, i = c.xyMinMax, r = B(n), a = B(i), o = [
                r[0] / a[0],
                r[1] / a[1]
            ], isNaN(o[0]) && (o[0] = 1), isNaN(o[1]) && (o[1] = 1), o)) : l.values;
        }
    }, this);
};
d.makePanelOpts = function(t, e) {
    return i.map(this._targetInfoList, function(n) {
        var i = n.getPanelRect();
        return {
            panelId: n.panelId,
            defaultBrushType: e && e(n),
            clipPath: o.makeRectPanelClipPath(i),
            isTargetByCursor: o.makeRectIsTargetByCursor(i, t, n.coordSysModel),
            getLinearBrushOtherExtent: o.makeLinearBrushOtherExtent(i)
        };
    });
};
d.controlSeries = function(t, e, n) {
    var i = this.findTargetInfo(t, n);
    return !0 === i || i && l(i.coordSyses, e.coordinateSystem) >= 0;
};
d.findTargetInfo = function(t, e) {
    for(var n = this._targetInfoList, i = p(e, t), r = 0; r < n.length; r++){
        var a = n[r], o = t.panelId;
        if (o) {
            if (a.panelId === o) return a;
        } else for(r = 0; r < v.length; r++)if (v[r](i, a)) return a;
    }
    return !0;
};
var g = {
    grid: function(t, e) {
        var n = t.xAxisModels, r = t.yAxisModels, a = t.gridModels, o = i.createHashMap(), c = {}, u = {};
        (n || r || a) && (s(n, function(t) {
            var e = t.axis.grid.model;
            o.set(e.id, e);
            c[e.id] = !0;
        }), s(r, function(t) {
            var e = t.axis.grid.model;
            o.set(e.id, e);
            u[e.id] = !0;
        }), s(a, function(t) {
            o.set(t.id, t);
            c[t.id] = !0;
            u[t.id] = !0;
        }), o.each(function(t) {
            var i = t.coordinateSystem, a = [];
            s(i.getCartesians(), function(t, e) {
                (l(n, t.getAxis("x").model) >= 0 || l(r, t.getAxis("y").model) >= 0) && a.push(t);
            });
            e.push({
                panelId: "grid--" + t.id,
                gridModel: t,
                coordSysModel: t,
                coordSys: a[0],
                coordSyses: a,
                getPanelRect: m.grid,
                xAxisDeclared: c[t.id],
                yAxisDeclared: u[t.id]
            });
        }));
    },
    geo: function(t, e) {
        s(t.geoModels, function(t) {
            var n = t.coordinateSystem;
            e.push({
                panelId: "geo--" + t.id,
                geoModel: t,
                coordSysModel: t,
                coordSys: n,
                coordSyses: [
                    n
                ],
                getPanelRect: m.geo
            });
        });
    }
}, v = [
    function(t, e) {
        var n = t.xAxisModel, i = t.yAxisModel, r = t.gridModel;
        return !r && n && (r = n.axis.grid.model), !r && i && (r = i.axis.grid.model), r && r === e.gridModel;
    },
    function(t, e) {
        var n = t.geoModel;
        return n && n === e.geoModel;
    }
], m = {
    grid: function() {
        return this.coordSys.grid.getRect().clone();
    },
    geo: function() {
        var t = this.coordSys, e = t.getBoundingRect().clone();
        return e.applyTransform(r.getTransform(t)), e;
    }
}, y = {
    lineX: c(w, 0),
    lineY: c(w, 1),
    rect: function(t, e, n) {
        var i = e[u[t]]([
            n[0][0],
            n[1][0]
        ]), r = e[u[t]]([
            n[0][1],
            n[1][1]
        ]), a = [
            f([
                i[0],
                r[0]
            ]),
            f([
                i[1],
                r[1]
            ])
        ];
        return {
            values: a,
            xyMinMax: a
        };
    },
    polygon: function(t, e, n) {
        var r = [
            [
                1 / 0,
                -1 / 0
            ],
            [
                1 / 0,
                -1 / 0
            ]
        ];
        return {
            values: i.map(n, function(n) {
                var i = e[u[t]](n);
                return r[0][0] = Math.min(r[0][0], i[0]), r[1][0] = Math.min(r[1][0], i[1]), r[0][1] = Math.max(r[0][1], i[0]), r[1][1] = Math.max(r[1][1], i[1]), i;
            }),
            xyMinMax: r
        };
    }
};
function w(t, e, n, r) {
    var a = n.getAxis([
        "x",
        "y"
    ][t]), o = f(i.map([
        0,
        1
    ], function(t) {
        return e ? a.coordToData(a.toLocalCoord(r[t])) : a.toGlobalCoord(a.dataToCoord(r[t]));
    })), s = [];
    return s[t] = o, s[1 - t] = [
        NaN,
        NaN
    ], {
        values: o,
        xyMinMax: s
    };
}
var b = {
    lineX: c(x, 0),
    lineY: c(x, 1),
    rect: function(t, e, n) {
        return [
            [
                t[0][0] - n[0] * e[0][0],
                t[0][1] - n[0] * e[0][1]
            ],
            [
                t[1][0] - n[1] * e[1][0],
                t[1][1] - n[1] * e[1][1]
            ]
        ];
    },
    polygon: function(t, e, n) {
        return i.map(t, function(t, i) {
            return [
                t[0] - n[0] * e[i][0],
                t[1] - n[1] * e[i][1]
            ];
        });
    }
};
function x(t, e, n, i) {
    return [
        e[0] - i[t] * n[0],
        e[1] - i[t] * n[1]
    ];
}
function B(t) {
    return t ? [
        t[0][1] - t[0][0],
        t[1][1] - t[1][0]
    ] : [
        NaN,
        NaN
    ];
}
var C = h;
module.exports = C;
