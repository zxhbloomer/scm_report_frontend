var i = require("./module-1133.js"), r = require("./module-32.js"), a = require("./module-116.js"), o = require("./module-38.js"), s = o.parsePercent, l = o.round, c = o.linearMap;
function u(t, e) {
    return e && ("string" == typeof e ? t = e.replace("{value}", null != t ? t : "") : "function" == typeof e && (t = e(t))), t;
}
var A = 2 * Math.PI, h = a.extend({
    type: "gauge",
    render: function(t, e, n) {
        this.group.removeAll();
        var i = t.get("axisLine.lineStyle.color"), r = function(t, e) {
            var n = t.get("center"), i = e.getWidth(), r = e.getHeight(), a = Math.min(i, r);
            return {
                cx: s(n[0], e.getWidth()),
                cy: s(n[1], e.getHeight()),
                r: s(t.get("radius"), a / 2)
            };
        }(t, n);
        this._renderMain(t, e, n, i, r);
    },
    dispose: function() {},
    _renderMain: function(t, e, n, i, a) {
        for(var o = this.group, s = t.getModel("axisLine"), l = s.getModel("lineStyle"), c = t.get("clockwise"), u = -t.get("startAngle") / 180 * Math.PI, h = ((v = -t.get("endAngle") / 180 * Math.PI) - u) % A, d = u, f = l.get("width"), p = s.get("show"), g = 0; p && g < i.length; g++){
            var v = u + h * Math.min(Math.max(i[g][0], 0), 1), m = new r.Sector({
                shape: {
                    startAngle: d,
                    endAngle: v,
                    cx: a.cx,
                    cy: a.cy,
                    clockwise: c,
                    r0: a.r - f,
                    r: a.r
                },
                silent: !0
            });
            m.setStyle({
                fill: i[g][1]
            });
            m.setStyle(l.getLineStyle([
                "color",
                "borderWidth",
                "borderColor"
            ]));
            o.add(m);
            d = v;
        }
        var y = function(t) {
            if (t <= 0) return i[0][1];
            for(var e = 0; e < i.length; e++)if (i[e][0] >= t && (0 === e ? 0 : i[e - 1][0]) < t) return i[e][1];
            return i[e - 1][1];
        };
        if (!c) {
            var w = u;
            u = v;
            v = w;
        }
        this._renderTicks(t, e, n, y, a, u, v, c);
        this._renderPointer(t, e, n, y, a, u, v, c);
        this._renderTitle(t, e, n, y, a);
        this._renderDetail(t, e, n, y, a);
    },
    _renderTicks: function(t, e, n, i, a, o, c, A) {
        for(var h = this.group, d = a.cx, f = a.cy, p = a.r, g = +t.get("min"), v = +t.get("max"), m = t.getModel("splitLine"), y = t.getModel("axisTick"), w = t.getModel("axisLabel"), b = t.get("splitNumber"), x = y.get("splitNumber"), B = s(m.get("length"), p), C = s(y.get("length"), p), _ = o, S = (c - o) / b, k = S / x, I = m.getModel("lineStyle").getLineStyle(), L = y.getModel("lineStyle").getLineStyle(), M = 0; M <= b; M++){
            var T = Math.cos(_), D = Math.sin(_);
            if (m.get("show")) {
                var F = new r.Line({
                    shape: {
                        x1: T * p + d,
                        y1: D * p + f,
                        x2: T * (p - B) + d,
                        y2: D * (p - B) + f
                    },
                    style: I,
                    silent: !0
                });
                "auto" === I.stroke && F.setStyle({
                    stroke: i(M / b)
                });
                h.add(F);
            }
            if (w.get("show")) {
                var E = u(l(M / b * (v - g) + g), w.get("formatter")), O = w.get("distance"), P = i(M / b);
                h.add(new r.Text({
                    style: r.setTextStyle({}, w, {
                        text: E,
                        x: T * (p - B - O) + d,
                        y: D * (p - B - O) + f,
                        textVerticalAlign: D < -.4 ? "top" : D > .4 ? "bottom" : "middle",
                        textAlign: T < -.4 ? "left" : T > .4 ? "right" : "center"
                    }, {
                        autoColor: P
                    }),
                    silent: !0
                }));
            }
            if (y.get("show") && M !== b) {
                for(var N = 0; N <= x; N++){
                    T = Math.cos(_);
                    D = Math.sin(_);
                    var U = new r.Line({
                        shape: {
                            x1: T * p + d,
                            y1: D * p + f,
                            x2: T * (p - C) + d,
                            y2: D * (p - C) + f
                        },
                        silent: !0,
                        style: L
                    });
                    "auto" === L.stroke && U.setStyle({
                        stroke: i((M + N / x) / b)
                    });
                    h.add(U);
                    _ += k;
                }
                _ -= k;
            } else _ += S;
        }
    },
    _renderPointer: function(t, e, n, a, o, l, u, A) {
        var h = this.group, d = this._data;
        if (t.get("pointer.show")) {
            var f = [
                +t.get("min"),
                +t.get("max")
            ], p = [
                l,
                u
            ], g = t.getData(), v = g.mapDimension("value");
            g.diff(d).add(function(e) {
                var n = new i({
                    shape: {
                        angle: l
                    }
                });
                r.initProps(n, {
                    shape: {
                        angle: c(g.get(v, e), f, p, !0)
                    }
                }, t);
                h.add(n);
                g.setItemGraphicEl(e, n);
            }).update(function(e, n) {
                var i = d.getItemGraphicEl(n);
                r.updateProps(i, {
                    shape: {
                        angle: c(g.get(v, e), f, p, !0)
                    }
                }, t);
                h.add(i);
                g.setItemGraphicEl(e, i);
            }).remove(function(t) {
                var e = d.getItemGraphicEl(t);
                h.remove(e);
            }).execute();
            g.eachItemGraphicEl(function(t, e) {
                var n = g.getItemModel(e), i = n.getModel("pointer");
                t.setShape({
                    x: o.cx,
                    y: o.cy,
                    width: s(i.get("width"), o.r),
                    r: s(i.get("length"), o.r)
                });
                t.useStyle(n.getModel("itemStyle").getItemStyle());
                "auto" === t.style.fill && t.setStyle("fill", a(c(g.get(v, e), f, [
                    0,
                    1
                ], !0)));
                r.setHoverStyle(t, n.getModel("emphasis.itemStyle").getItemStyle());
            });
            this._data = g;
        } else d && d.eachItemGraphicEl(function(t) {
            h.remove(t);
        });
    },
    _renderTitle: function(t, e, n, i, a) {
        var o = t.getData(), l = o.mapDimension("value"), u = t.getModel("title");
        if (u.get("show")) {
            var A = u.get("offsetCenter"), h = a.cx + s(A[0], a.r), d = a.cy + s(A[1], a.r), f = +t.get("min"), p = +t.get("max"), g = t.getData().get(l, 0), v = i(c(g, [
                f,
                p
            ], [
                0,
                1
            ], !0));
            this.group.add(new r.Text({
                silent: !0,
                style: r.setTextStyle({}, u, {
                    x: h,
                    y: d,
                    text: o.getName(0),
                    textAlign: "center",
                    textVerticalAlign: "middle"
                }, {
                    autoColor: v,
                    forceRich: !0
                })
            }));
        }
    },
    _renderDetail: function(t, e, n, i, a) {
        var o = t.getModel("detail"), l = +t.get("min"), A = +t.get("max");
        if (o.get("show")) {
            var h = o.get("offsetCenter"), d = a.cx + s(h[0], a.r), f = a.cy + s(h[1], a.r), p = s(o.get("width"), a.r), g = s(o.get("height"), a.r), v = t.getData(), m = v.get(v.mapDimension("value"), 0), y = i(c(m, [
                l,
                A
            ], [
                0,
                1
            ], !0));
            this.group.add(new r.Text({
                silent: !0,
                style: r.setTextStyle({}, o, {
                    x: d,
                    y: f,
                    text: u(m, o.get("formatter")),
                    textWidth: isNaN(p) ? null : p,
                    textHeight: isNaN(g) ? null : g,
                    textAlign: "center",
                    textVerticalAlign: "middle"
                }, {
                    autoColor: y,
                    forceRich: !0
                })
            }));
        }
    }
});
module.exports = h;
