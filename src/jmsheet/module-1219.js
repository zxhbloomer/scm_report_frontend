var i = require("./module-3.js"), r = require("./module-32.js"), a = require("./module-75.js"), o = require("./module-177.js"), s = require("./module-152.js"), l = [
    "axisLine",
    "axisLabel",
    "axisTick",
    "minorTick",
    "splitLine",
    "minorSplitLine",
    "splitArea"
];
function c(t, e, n) {
    e[1] > e[0] && (e = e.slice().reverse());
    var i = t.coordToPoint([
        e[0],
        n
    ]), r = t.coordToPoint([
        e[1],
        n
    ]);
    return {
        x1: i[0],
        y1: i[1],
        x2: r[0],
        y2: r[1]
    };
}
function u(t) {
    return t.getRadiusAxis().inverse ? 0 : 1;
}
function A(t) {
    var e = t[0], n = t[t.length - 1];
    e && n && Math.abs(Math.abs(e.coord - n.coord) - 360) < 1e-4 && t.pop();
}
var h = o.extend({
    type: "angleAxis",
    axisPointerClass: "PolarAxisPointer",
    render: function(t, e) {
        if (this.group.removeAll(), t.get("show")) {
            var n = t.axis, r = n.polar, a = r.getRadiusAxis().getExtent(), o = n.getTicksCoords(), s = n.getMinorTicksCoords(), c = i.map(n.getViewLabels(), function(t) {
                return (t = i.clone(t)).coord = n.dataToCoord(t.tickValue), t;
            });
            A(c);
            A(o);
            i.each(l, function(e) {
                !t.get(e + ".show") || n.scale.isBlank() && "axisLine" !== e || this["_" + e](t, r, o, s, a, c);
            }, this);
        }
    },
    _axisLine: function(t, e, n, i, a) {
        var o, s = t.getModel("axisLine.lineStyle"), l = u(e), c = l ? 0 : 1;
        (o = 0 === a[c] ? new r.Circle({
            shape: {
                cx: e.cx,
                cy: e.cy,
                r: a[l]
            },
            style: s.getLineStyle(),
            z2: 1,
            silent: !0
        }) : new r.Ring({
            shape: {
                cx: e.cx,
                cy: e.cy,
                r: a[l],
                r0: a[c]
            },
            style: s.getLineStyle(),
            z2: 1,
            silent: !0
        })).style.fill = null;
        this.group.add(o);
    },
    _axisTick: function(t, e, n, a, o) {
        var s = t.getModel("axisTick"), l = (s.get("inside") ? -1 : 1) * s.get("length"), A = o[u(e)], h = i.map(n, function(t) {
            return new r.Line({
                shape: c(e, [
                    A,
                    A + l
                ], t.coord)
            });
        });
        this.group.add(r.mergePath(h, {
            style: i.defaults(s.getModel("lineStyle").getLineStyle(), {
                stroke: t.get("axisLine.lineStyle.color")
            })
        }));
    },
    _minorTick: function(t, e, n, a, o) {
        if (a.length) {
            for(var s = t.getModel("axisTick"), l = t.getModel("minorTick"), A = (s.get("inside") ? -1 : 1) * l.get("length"), h = o[u(e)], d = [], f = 0; f < a.length; f++)for(var p = 0; p < a[f].length; p++)d.push(new r.Line({
                shape: c(e, [
                    h,
                    h + A
                ], a[f][p].coord)
            }));
            this.group.add(r.mergePath(d, {
                style: i.defaults(l.getModel("lineStyle").getLineStyle(), i.defaults(s.getLineStyle(), {
                    stroke: t.get("axisLine.lineStyle.color")
                }))
            }));
        }
    },
    _axisLabel: function(t, e, n, o, l, c) {
        var A = t.getCategories(!0), h = t.getModel("axisLabel"), d = h.get("margin"), f = t.get("triggerEvent");
        i.each(c, function(n, i) {
            var o = h, c = n.tickValue, p = l[u(e)], g = e.coordToPoint([
                p + d,
                n.coord
            ]), v = e.cx, m = e.cy, y = Math.abs(g[0] - v) / p < .3 ? "center" : g[0] > v ? "left" : "right", w = Math.abs(g[1] - m) / p < .3 ? "middle" : g[1] > m ? "top" : "bottom";
            A && A[c] && A[c].textStyle && (o = new a(A[c].textStyle, h, h.ecModel));
            var b = new r.Text({
                silent: s.isLabelSilent(t)
            });
            this.group.add(b);
            r.setTextStyle(b.style, o, {
                x: g[0],
                y: g[1],
                textFill: o.getTextColor() || t.get("axisLine.lineStyle.color"),
                text: n.formattedLabel,
                textAlign: y,
                textVerticalAlign: w
            });
            f && (b.eventData = s.makeAxisEventDataBase(t), b.eventData.targetType = "axisLabel", b.eventData.value = n.rawLabel);
        }, this);
    },
    _splitLine: function(t, e, n, a, o) {
        var s = t.getModel("splitLine").getModel("lineStyle"), l = s.get("color"), u = 0;
        l = l instanceof Array ? l : [
            l
        ];
        for(var A = [], h = 0; h < n.length; h++){
            var d = u++ % l.length;
            A[d] = A[d] || [];
            A[d].push(new r.Line({
                shape: c(e, o, n[h].coord)
            }));
        }
        for(h = 0; h < A.length; h++)this.group.add(r.mergePath(A[h], {
            style: i.defaults({
                stroke: l[h % l.length]
            }, s.getLineStyle()),
            silent: !0,
            z: t.get("z")
        }));
    },
    _minorSplitLine: function(t, e, n, i, a) {
        if (i.length) {
            for(var o = t.getModel("minorSplitLine").getModel("lineStyle"), s = [], l = 0; l < i.length; l++)for(var u = 0; u < i[l].length; u++)s.push(new r.Line({
                shape: c(e, a, i[l][u].coord)
            }));
            this.group.add(r.mergePath(s, {
                style: o.getLineStyle(),
                silent: !0,
                z: t.get("z")
            }));
        }
    },
    _splitArea: function(t, e, n, a, o) {
        if (n.length) {
            var s = t.getModel("splitArea").getModel("areaStyle"), l = s.get("color"), c = 0;
            l = l instanceof Array ? l : [
                l
            ];
            for(var u = [], A = Math.PI / 180, h = -n[0].coord * A, d = Math.min(o[0], o[1]), f = Math.max(o[0], o[1]), p = t.get("clockwise"), g = 1; g < n.length; g++){
                var v = c++ % l.length;
                u[v] = u[v] || [];
                u[v].push(new r.Sector({
                    shape: {
                        cx: e.cx,
                        cy: e.cy,
                        r0: d,
                        r: f,
                        startAngle: h,
                        endAngle: -n[g].coord * A,
                        clockwise: p
                    },
                    silent: !0
                }));
                h = -n[g].coord * A;
            }
            for(g = 0; g < u.length; g++)this.group.add(r.mergePath(u[g], {
                style: i.defaults({
                    fill: l[g % l.length]
                }, s.getAreaStyle()),
                silent: !0
            }));
        }
    }
});
module.exports = h;
