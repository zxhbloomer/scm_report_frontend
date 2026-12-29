var i = require("./module-3.js"), r = require("./module-104.js"), a = require("./module-38.js"), o = require("./module-379.js"), s = require("./module-368.js"), l = require("./module-380.js"), c = require("./module-117.js").getStackedDimension, u = function(t, e, n, r) {
    var a = t.getData(), s = r.type;
    if (!i.isArray(r) && ("min" === s || "max" === s || "average" === s || "median" === s || null != r.xAxis || null != r.yAxis)) {
        var l, u;
        if (null != r.yAxis || null != r.xAxis) l = e.getAxis(null != r.yAxis ? "y" : "x"), u = i.retrieve(r.yAxis, r.xAxis);
        else {
            var A = o.getAxisInfo(r, a, e, t);
            l = A.valueAxis;
            var h = c(a, A.valueDataDim);
            u = o.numCalculate(a, h, s);
        }
        var d = "x" === l.dim ? 0 : 1, f = 1 - d, p = i.clone(r), g = {};
        p.type = null;
        p.coord = [];
        g.coord = [];
        p.coord[f] = -1 / 0;
        g.coord[f] = 1 / 0;
        var v = n.get("precision");
        v >= 0 && "number" == typeof u && (u = +u.toFixed(Math.min(v, 20)));
        p.coord[d] = g.coord[d] = u;
        r = [
            p,
            g,
            {
                type: s,
                valueIndex: r.valueIndex,
                value: u
            }
        ];
    }
    return (r = [
        o.dataTransform(t, r[0]),
        o.dataTransform(t, r[1]),
        i.extend({}, r[2])
    ])[2].type = r[2].type || "", i.merge(r[2], r[0]), i.merge(r[2], r[1]), r;
};
function A(t) {
    return !isNaN(t) && !isFinite(t);
}
function h(t, e, n, i) {
    var r = 1 - t, a = i.dimensions[t];
    return A(e[r]) && A(n[r]) && e[t] === n[t] && i.getAxis(a).containData(e[t]);
}
function d(t, e) {
    if ("cartesian2d" === t.type) {
        var n = e[0].coord, i = e[1].coord;
        if (n && i && (h(1, n, i, t) || h(0, n, i, t))) return !0;
    }
    return o.dataFilter(t, e[0]) && o.dataFilter(t, e[1]);
}
function f(t, e, n, i, r) {
    var o, s = i.coordinateSystem, l = t.getItemModel(e), c = a.parsePercent(l.get("x"), r.getWidth()), u = a.parsePercent(l.get("y"), r.getHeight());
    if (isNaN(c) || isNaN(u)) {
        if (i.getMarkerPosition) o = i.getMarkerPosition(t.getValues(t.dimensions, e));
        else {
            var h = s.dimensions, d = t.get(h[0], e), f = t.get(h[1], e);
            o = s.dataToPoint([
                d,
                f
            ]);
        }
        if ("cartesian2d" === s.type) {
            var p = s.getAxis("x"), g = s.getAxis("y");
            h = s.dimensions;
            A(t.get(h[0], e)) ? o[0] = p.toGlobalCoord(p.getExtent()[n ? 0 : 1]) : A(t.get(h[1], e)) && (o[1] = g.toGlobalCoord(g.getExtent()[n ? 0 : 1]));
        }
        isNaN(c) || (o[0] = c);
        isNaN(u) || (o[1] = u);
    } else o = [
        c,
        u
    ];
    t.setItemLayout(e, o);
}
var p = l.extend({
    type: "markLine",
    updateTransform: function(t, e, n) {
        e.eachSeries(function(t) {
            var e = t.markLineModel;
            if (e) {
                var i = e.getData(), r = e.__from, a = e.__to;
                r.each(function(e) {
                    f(r, e, !0, t, n);
                    f(a, e, !1, t, n);
                });
                i.each(function(t) {
                    i.setItemLayout(t, [
                        r.getItemLayout(t),
                        a.getItemLayout(t)
                    ]);
                });
                this.markerGroupMap.get(t.id).updateLayout();
            }
        }, this);
    },
    renderSeries: function(t, e, n, a) {
        var l = t.coordinateSystem, c = t.id, A = t.getData(), h = this.markerGroupMap, p = h.get(c) || h.set(c, new s);
        this.group.add(p.group);
        var g = function(t, e, n) {
            var a;
            a = t ? i.map(t && t.dimensions, function(t) {
                var n = e.getData().getDimensionInfo(e.getData().mapDimension(t)) || {};
                return i.defaults({
                    name: t
                }, n);
            }) : [
                {
                    name: "value",
                    type: "float"
                }
            ];
            var s = new r(a, n), l = new r(a, n), c = new r([], n), A = i.map(n.get("data"), i.curry(u, e, t, n));
            t && (A = i.filter(A, i.curry(d, t)));
            var h = t ? o.dimValueGetter : function(t) {
                return t.value;
            };
            return s.initData(i.map(A, function(t) {
                return t[0];
            }), null, h), l.initData(i.map(A, function(t) {
                return t[1];
            }), null, h), c.initData(i.map(A, function(t) {
                return t[2];
            })), c.hasItemOption = !0, {
                from: s,
                to: l,
                line: c
            };
        }(l, t, e), v = g.from, m = g.to, y = g.line;
        e.__from = v;
        e.__to = m;
        e.setData(y);
        var w = e.get("symbol"), b = e.get("symbolSize");
        function x(e, n, i) {
            var r = e.getItemModel(n);
            f(e, n, i, t, a);
            e.setItemVisual(n, {
                symbolRotate: r.get("symbolRotate"),
                symbolSize: r.get("symbolSize") || b[i ? 0 : 1],
                symbol: r.get("symbol", !0) || w[i ? 0 : 1],
                color: r.get("itemStyle.color") || A.getVisual("color")
            });
        }
        i.isArray(w) || (w = [
            w,
            w
        ]);
        "number" == typeof b && (b = [
            b,
            b
        ]);
        g.from.each(function(t) {
            x(v, t, !0);
            x(m, t, !1);
        });
        y.each(function(t) {
            var e = y.getItemModel(t).get("lineStyle.color");
            y.setItemVisual(t, {
                color: e || v.getItemVisual(t, "color")
            });
            y.setItemLayout(t, [
                v.getItemLayout(t),
                m.getItemLayout(t)
            ]);
            y.setItemVisual(t, {
                fromSymbolRotate: v.getItemVisual(t, "symbolRotate"),
                fromSymbolSize: v.getItemVisual(t, "symbolSize"),
                fromSymbol: v.getItemVisual(t, "symbol"),
                toSymbolRotate: m.getItemVisual(t, "symbolRotate"),
                toSymbolSize: m.getItemVisual(t, "symbolSize"),
                toSymbol: m.getItemVisual(t, "symbol")
            });
        });
        p.updateData(y);
        g.line.eachItemGraphicEl(function(t, n) {
            t.traverse(function(t) {
                t.dataModel = e;
            });
        });
        p.__keep = !0;
        p.group.silent = e.get("silent") || t.get("silent");
    }
});
module.exports = p;
