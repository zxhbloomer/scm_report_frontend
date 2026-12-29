var i = require("./module-23.js"), r = require("./module-32.js"), a = require("./module-3.js"), o = require("./module-105.js");
var s = i.extendChartView({
    type: "radar",
    render: function(t, e, n) {
        var i = t.coordinateSystem, s = this.group, l = t.getData(), c = this._data;
        function u(t, e) {
            var n = t.getItemVisual(e, "symbol") || "circle", i = t.getItemVisual(e, "color");
            if ("none" !== n) {
                var r = function(t) {
                    return a.isArray(t) || (t = [
                        +t,
                        +t
                    ]), t;
                }(t.getItemVisual(e, "symbolSize")), s = o.createSymbol(n, -1, -1, 2, 2, i), l = t.getItemVisual(e, "symbolRotate") || 0;
                return s.attr({
                    style: {
                        strokeNoScale: !0
                    },
                    z2: 100,
                    scale: [
                        r[0] / 2,
                        r[1] / 2
                    ],
                    rotation: l * Math.PI / 180 || 0
                }), s;
            }
        }
        function A(e, n, i, a, o, s) {
            i.removeAll();
            for(var l = 0; l < n.length - 1; l++){
                var c = u(a, o);
                c && (c.__dimIdx = l, e[l] ? (c.attr("position", e[l]), r[s ? "initProps" : "updateProps"](c, {
                    position: n[l]
                }, t, o)) : c.attr("position", n[l]), i.add(c));
            }
        }
        function h(t) {
            return a.map(t, function(t) {
                return [
                    i.cx,
                    i.cy
                ];
            });
        }
        l.diff(c).add(function(e) {
            var n = l.getItemLayout(e);
            if (n) {
                var i = new r.Polygon, a = new r.Polyline, o = {
                    shape: {
                        points: n
                    }
                };
                i.shape.points = h(n);
                a.shape.points = h(n);
                r.initProps(i, o, t, e);
                r.initProps(a, o, t, e);
                var s = new r.Group, c = new r.Group;
                s.add(a);
                s.add(i);
                s.add(c);
                A(a.shape.points, n, c, l, e, !0);
                l.setItemGraphicEl(e, s);
            }
        }).update(function(e, n) {
            var i = c.getItemGraphicEl(n), a = i.childAt(0), o = i.childAt(1), s = i.childAt(2), u = {
                shape: {
                    points: l.getItemLayout(e)
                }
            };
            u.shape.points && (A(a.shape.points, u.shape.points, s, l, e, !1), r.updateProps(a, u, t), r.updateProps(o, u, t), l.setItemGraphicEl(e, i));
        }).remove(function(t) {
            s.remove(c.getItemGraphicEl(t));
        }).execute();
        l.eachItemGraphicEl(function(t, e) {
            var n = l.getItemModel(e), i = t.childAt(0), o = t.childAt(1), c = t.childAt(2), u = l.getItemVisual(e, "color");
            s.add(t);
            i.useStyle(a.defaults(n.getModel("lineStyle").getLineStyle(), {
                fill: "none",
                stroke: u
            }));
            i.hoverStyle = n.getModel("emphasis.lineStyle").getLineStyle();
            var A = n.getModel("areaStyle"), h = n.getModel("emphasis.areaStyle"), d = A.isEmpty() && A.parentModel.isEmpty(), f = h.isEmpty() && h.parentModel.isEmpty();
            f = f && d;
            o.ignore = d;
            o.useStyle(a.defaults(A.getAreaStyle(), {
                fill: u,
                opacity: .7
            }));
            o.hoverStyle = h.getAreaStyle();
            var p = n.getModel("itemStyle").getItemStyle([
                "color"
            ]), g = n.getModel("emphasis.itemStyle").getItemStyle(), v = n.getModel("label"), m = n.getModel("emphasis.label");
            c.eachChild(function(t) {
                t.setStyle(p);
                t.hoverStyle = a.clone(g);
                var n = l.get(l.dimensions[t.__dimIdx], e);
                (null == n || isNaN(n)) && (n = "");
                r.setLabelStyle(t.style, t.hoverStyle, v, m, {
                    labelFetcher: l.hostModel,
                    labelDataIndex: e,
                    labelDimIndex: t.__dimIdx,
                    defaultText: n,
                    autoColor: u,
                    isRectText: !0
                });
            });
            t.highDownOnUpdate = function(t, e) {
                o.attr("ignore", "emphasis" === e ? f : d);
            };
            r.setHoverStyle(t);
        });
        this._data = l;
    },
    remove: function() {
        this.group.removeAll();
        this._data = null;
    },
    dispose: function() {}
});
module.exports = s;
