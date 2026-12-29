require("./module-51.js").__DEV__;
var i = require("./module-3.js"), r = i.isObject, a = i.each, o = i.map, s = i.indexOf, l = (i.retrieve, require("./module-61.js").getLayoutRect), c = require("./module-110.js"), u = c.createScaleByModel, A = c.ifAxisCrossZero, h = c.niceScaleExtent, d = c.estimateLabelUnionRect, f = require("./module-1057.js"), p = require("./module-1059.js"), g = require("./module-109.js"), v = require("./module-117.js").getStackedDimension;
function m(t, e, n) {
    return t.getCoordSysModel() === e;
}
function y(t, e, n) {
    this._coordsMap = {};
    this._coordsList = [];
    this._axesMap = {};
    this._axesList = [];
    this._initCartesian(t, e, n);
    this.model = t;
}
require("./module-1060.js");
var w = y.prototype;
function b(t, e, n, i) {
    n.getAxesOnZeroOf = function() {
        return r ? [
            r
        ] : [];
    };
    var r, a = t[e], o = n.model, s = o.get("axisLine.onZero"), l = o.get("axisLine.onZeroAxisIndex");
    if (s) {
        if (null != l) x(a[l]) && (r = a[l]);
        else for(var c in a)if (a.hasOwnProperty(c) && x(a[c]) && !i[u(a[c])]) {
            r = a[c];
            break;
        }
        r && (i[u(r)] = !0);
    }
    function u(t) {
        return t.dim + "_" + t.index;
    }
}
function x(t) {
    return t && "category" !== t.type && "time" !== t.type && A(t);
}
w.type = "grid";
w.axisPointerEnabled = !0;
w.getRect = function() {
    return this._rect;
};
w.update = function(t, e) {
    var n = this._axesMap;
    this._updateScale(t, this.model);
    a(n.x, function(t) {
        h(t.scale, t.model);
    });
    a(n.y, function(t) {
        h(t.scale, t.model);
    });
    var i = {};
    a(n.x, function(t) {
        b(n, "y", t, i);
    });
    a(n.y, function(t) {
        b(n, "x", t, i);
    });
    this.resize(this.model, e);
};
w.resize = function(t, e, n) {
    var i = l(t.getBoxLayoutParams(), {
        width: e.getWidth(),
        height: e.getHeight()
    });
    this._rect = i;
    var r = this._axesList;
    function o() {
        a(r, function(t) {
            var e = t.isHorizontal(), n = e ? [
                0,
                i.width
            ] : [
                0,
                i.height
            ], r = t.inverse ? 1 : 0;
            t.setExtent(n[r], n[1 - r]);
            (function(t, e) {
                var n = t.getExtent(), i = n[0] + n[1];
                t.toGlobalCoord = "x" === t.dim ? function(t) {
                    return t + e;
                } : function(t) {
                    return i - t + e;
                };
                t.toLocalCoord = "x" === t.dim ? function(t) {
                    return t - e;
                } : function(t) {
                    return i - t + e;
                };
            })(t, e ? i.x : i.y);
        });
    }
    o();
    !n && t.get("containLabel") && (a(r, function(t) {
        if (!t.model.get("axisLabel.inside")) {
            var e = d(t);
            if (e) {
                var n = t.isHorizontal() ? "height" : "width", r = t.model.get("axisLabel.margin");
                i[n] -= e[n] + r;
                "top" === t.position ? i.y += e.height + r : "left" === t.position && (i.x += e.width + r);
            }
        }
    }), o());
};
w.getAxis = function(t, e) {
    var n = this._axesMap[t];
    if (null != n) {
        if (null == e) {
            for(var i in n)if (n.hasOwnProperty(i)) return n[i];
        }
        return n[e];
    }
};
w.getAxes = function() {
    return this._axesList.slice();
};
w.getCartesian = function(t, e) {
    if (null != t && null != e) {
        var n = "x" + t + "y" + e;
        return this._coordsMap[n];
    }
    r(t) && (e = t.yAxisIndex, t = t.xAxisIndex);
    for(var i = 0, a = this._coordsList; i < a.length; i++)if (a[i].getAxis("x").index === t || a[i].getAxis("y").index === e) return a[i];
};
w.getCartesians = function() {
    return this._coordsList.slice();
};
w.convertToPixel = function(t, e, n) {
    var i = this._findConvertTarget(t, e);
    return i.cartesian ? i.cartesian.dataToPoint(n) : i.axis ? i.axis.toGlobalCoord(i.axis.dataToCoord(n)) : null;
};
w.convertFromPixel = function(t, e, n) {
    var i = this._findConvertTarget(t, e);
    return i.cartesian ? i.cartesian.pointToData(n) : i.axis ? i.axis.coordToData(i.axis.toLocalCoord(n)) : null;
};
w._findConvertTarget = function(t, e) {
    var n, i, r = e.seriesModel, a = e.xAxisModel || r && r.getReferringComponents("xAxis")[0], o = e.yAxisModel || r && r.getReferringComponents("yAxis")[0], l = e.gridModel, c = this._coordsList;
    if (r) n = r.coordinateSystem, s(c, n) < 0 && (n = null);
    else if (a && o) n = this.getCartesian(a.componentIndex, o.componentIndex);
    else if (a) i = this.getAxis("x", a.componentIndex);
    else if (o) i = this.getAxis("y", o.componentIndex);
    else if (l) {
        l.coordinateSystem === this && (n = this._coordsList[0]);
    }
    return {
        cartesian: n,
        axis: i
    };
};
w.containPoint = function(t) {
    var e = this._coordsList[0];
    if (e) return e.containPoint(t);
};
w._initCartesian = function(t, e, n) {
    var i = {
        left: !1,
        right: !1,
        top: !1,
        bottom: !1
    }, r = {
        x: {},
        y: {}
    }, o = {
        x: 0,
        y: 0
    };
    if (e.eachComponent("xAxis", s("x"), this), e.eachComponent("yAxis", s("y"), this), !o.x || !o.y) return this._axesMap = {}, void (this._axesList = []);
    function s(e) {
        return function(n, a) {
            if (m(n, t)) {
                var s = n.get("position");
                "x" === e ? "top" !== s && "bottom" !== s && (s = i.bottom ? "top" : "bottom") : "left" !== s && "right" !== s && (s = i.left ? "right" : "left");
                i[s] = !0;
                var l = new p(e, u(n), [
                    0,
                    0
                ], n.get("type"), s), c = "category" === l.type;
                l.onBand = c && n.get("boundaryGap");
                l.inverse = n.get("inverse");
                n.axis = l;
                l.model = n;
                l.grid = this;
                l.index = a;
                this._axesList.push(l);
                r[e][a] = l;
                o[e]++;
            }
        };
    }
    this._axesMap = r;
    a(r.x, function(e, n) {
        a(r.y, function(i, r) {
            var a = "x" + n + "y" + r, o = new f(a);
            o.grid = this;
            o.model = t;
            this._coordsMap[a] = o;
            this._coordsList.push(o);
            o.addAxis(e);
            o.addAxis(i);
        }, this);
    }, this);
};
w._updateScale = function(t, e) {
    function n(t, e, n) {
        a(t.mapDimension(e.dim, !0), function(n) {
            e.scale.unionExtentFromData(t, v(t, n));
        });
    }
    a(this._axesList, function(t) {
        t.scale.setExtent(1 / 0, -1 / 0);
    });
    t.eachSeries(function(i) {
        if (_(i)) {
            var r = C(i, t), a = r[0], o = r[1];
            if (!m(a, e) || !m(o, e)) return;
            var s = this.getCartesian(a.componentIndex, o.componentIndex), l = i.getData(), c = s.getAxis("x"), u = s.getAxis("y");
            "list" === l.type && (n(l, c, i), n(l, u, i));
        }
    }, this);
};
w.getTooltipAxes = function(t) {
    var e = [], n = [];
    return a(this.getCartesians(), function(i) {
        var r = null != t && "auto" !== t ? i.getAxis(t) : i.getBaseAxis(), a = i.getOtherAxis(r);
        s(e, r) < 0 && e.push(r);
        s(n, a) < 0 && n.push(a);
    }), {
        baseAxes: e,
        otherAxes: n
    };
};
var B = [
    "xAxis",
    "yAxis"
];
function C(t, e) {
    return o(B, function(e) {
        return t.getReferringComponents(e)[0];
    });
}
function _(t) {
    return "cartesian2d" === t.get("coordinateSystem");
}
y.create = function(t, e) {
    var n = [];
    return t.eachComponent("grid", function(i, r) {
        var a = new y(i, t, e);
        a.name = "grid_" + r;
        a.resize(i, e, !0);
        i.coordinateSystem = a;
        n.push(a);
    }), t.eachSeries(function(t) {
        if (_(t)) {
            var e = C(t), n = e[0], i = e[1], r = n.getCoordSysModel().coordinateSystem;
            t.coordinateSystem = r.getCartesian(n.componentIndex, i.componentIndex);
        }
    }), n;
};
y.dimensions = y.prototype.dimensions = f.prototype.dimensions;
g.register("cartesian2d", y);
var S = y;
module.exports = S;
