var i = require("./module-3.js"), r = require("./module-115.js"), a = require("./module-104.js"), o = require("./module-38.js"), s = require("./module-32.js"), l = require("./module-379.js"), c = require("./module-380.js"), u = function(t, e, n, r) {
    var a = l.dataTransform(t, r[0]), o = l.dataTransform(t, r[1]), s = i.retrieve, c = a.coord, u = o.coord;
    c[0] = s(c[0], -1 / 0);
    c[1] = s(c[1], -1 / 0);
    u[0] = s(u[0], 1 / 0);
    u[1] = s(u[1], 1 / 0);
    var A = i.mergeAll([
        {},
        a,
        o
    ]);
    return A.coord = [
        a.coord,
        o.coord
    ], A.x0 = a.x, A.y0 = a.y, A.x1 = o.x, A.y1 = o.y, A;
};
function A(t) {
    return !isNaN(t) && !isFinite(t);
}
function h(t, e, n, i) {
    var r = 1 - t;
    return A(e[r]) && A(n[r]);
}
function d(t, e) {
    var n = e.coord[0], i = e.coord[1];
    return !("cartesian2d" !== t.type || !n || !i || !h(1, n, i) && !h(0, n, i)) || l.dataFilter(t, {
        coord: n,
        x: e.x0,
        y: e.y0
    }) || l.dataFilter(t, {
        coord: i,
        x: e.x1,
        y: e.y1
    });
}
function f(t, e, n, i, r) {
    var a, s = i.coordinateSystem, l = t.getItemModel(e), c = o.parsePercent(l.get(n[0]), r.getWidth()), u = o.parsePercent(l.get(n[1]), r.getHeight());
    if (isNaN(c) || isNaN(u)) {
        if (i.getMarkerPosition) a = i.getMarkerPosition(t.getValues(n, e));
        else {
            var h = [
                p = t.get(n[0], e),
                g = t.get(n[1], e)
            ];
            s.clampData && s.clampData(h, h);
            a = s.dataToPoint(h, !0);
        }
        if ("cartesian2d" === s.type) {
            var d = s.getAxis("x"), f = s.getAxis("y"), p = t.get(n[0], e), g = t.get(n[1], e);
            A(p) ? a[0] = d.toGlobalCoord(d.getExtent()["x0" === n[0] ? 0 : 1]) : A(g) && (a[1] = f.toGlobalCoord(f.getExtent()["y0" === n[1] ? 0 : 1]));
        }
        isNaN(c) || (a[0] = c);
        isNaN(u) || (a[1] = u);
    } else a = [
        c,
        u
    ];
    return a;
}
var p = [
    [
        "x0",
        "y0"
    ],
    [
        "x1",
        "y0"
    ],
    [
        "x1",
        "y1"
    ],
    [
        "x0",
        "y1"
    ]
];
c.extend({
    type: "markArea",
    updateTransform: function(t, e, n) {
        e.eachSeries(function(t) {
            var e = t.markAreaModel;
            if (e) {
                var r = e.getData();
                r.each(function(e) {
                    var a = i.map(p, function(i) {
                        return f(r, e, i, t, n);
                    });
                    r.setItemLayout(e, a);
                    r.getItemGraphicEl(e).setShape("points", a);
                });
            }
        }, this);
    },
    renderSeries: function(t, e, n, o) {
        var l = t.coordinateSystem, c = t.id, h = t.getData(), g = this.markerGroupMap, v = g.get(c) || g.set(c, {
            group: new s.Group
        });
        this.group.add(v.group);
        v.__keep = !0;
        var m = function(t, e, n) {
            var r, o, s = [
                "x0",
                "y0",
                "x1",
                "y1"
            ];
            t ? (r = i.map(t && t.dimensions, function(t) {
                var n = e.getData(), r = n.getDimensionInfo(n.mapDimension(t)) || {};
                return i.defaults({
                    name: t
                }, r);
            }), o = new a(i.map(s, function(t, e) {
                return {
                    name: t,
                    type: r[e % 2].type
                };
            }), n)) : o = new a(r = [
                {
                    name: "value",
                    type: "float"
                }
            ], n);
            var l = i.map(n.get("data"), i.curry(u, e, t, n));
            t && (l = i.filter(l, i.curry(d, t)));
            var c = t ? function(t, e, n, i) {
                return t.coord[Math.floor(i / 2)][i % 2];
            } : function(t) {
                return t.value;
            };
            return o.initData(l, null, c), o.hasItemOption = !0, o;
        }(l, t, e);
        e.setData(m);
        m.each(function(e) {
            var n = i.map(p, function(n) {
                return f(m, e, n, t, o);
            }), r = !0;
            i.each(p, function(t) {
                if (r) {
                    var n = m.get(t[0], e), i = m.get(t[1], e);
                    (A(n) || l.getAxis("x").containData(n)) && (A(i) || l.getAxis("y").containData(i)) && (r = !1);
                }
            });
            m.setItemLayout(e, {
                points: n,
                allClipped: r
            });
            m.setItemVisual(e, {
                color: h.getVisual("color")
            });
        });
        m.diff(v.__data).add(function(t) {
            var e = m.getItemLayout(t);
            if (!e.allClipped) {
                var n = new s.Polygon({
                    shape: {
                        points: e.points
                    }
                });
                m.setItemGraphicEl(t, n);
                v.group.add(n);
            }
        }).update(function(t, n) {
            var i = v.__data.getItemGraphicEl(n), r = m.getItemLayout(t);
            r.allClipped ? i && v.group.remove(i) : (i ? s.updateProps(i, {
                shape: {
                    points: r.points
                }
            }, e, t) : i = new s.Polygon({
                shape: {
                    points: r.points
                }
            }), m.setItemGraphicEl(t, i), v.group.add(i));
        }).remove(function(t) {
            var e = v.__data.getItemGraphicEl(t);
            v.group.remove(e);
        }).execute();
        m.eachItemGraphicEl(function(t, n) {
            var a = m.getItemModel(n), o = a.getModel("label"), l = a.getModel("emphasis.label"), c = m.getItemVisual(n, "color");
            t.useStyle(i.defaults(a.getModel("itemStyle").getItemStyle(), {
                fill: r.modifyAlpha(c, .4),
                stroke: c
            }));
            t.hoverStyle = a.getModel("emphasis.itemStyle").getItemStyle();
            s.setLabelStyle(t.style, t.hoverStyle, o, l, {
                labelFetcher: e,
                labelDataIndex: n,
                defaultText: m.getName(n) || "",
                isRectText: !0,
                autoColor: c
            });
            s.setHoverStyle(t, {});
            t.dataModel = e;
        });
        v.__data = m;
        v.group.silent = e.get("silent") || t.get("silent");
    }
});
