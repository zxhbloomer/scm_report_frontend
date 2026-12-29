var i = require("./module-3.js"), r = require("./module-32.js"), a = require("./module-152.js"), o = require("./module-177.js"), s = [
    "axisLine",
    "axisTickLabel",
    "axisName"
], l = [
    "splitLine",
    "splitArea",
    "minorSplitLine"
], c = o.extend({
    type: "radiusAxis",
    axisPointerClass: "PolarAxisPointer",
    render: function(t, e) {
        if (this.group.removeAll(), t.get("show")) {
            var n = t.axis, r = n.polar, o = r.getAngleAxis(), c = n.getTicksCoords(), u = n.getMinorTicksCoords(), A = o.getExtent()[0], h = n.getExtent(), d = function(t, e, n) {
                return {
                    position: [
                        t.cx,
                        t.cy
                    ],
                    rotation: n / 180 * Math.PI,
                    labelDirection: -1,
                    tickDirection: -1,
                    nameDirection: 1,
                    labelRotate: e.getModel("axisLabel").get("rotate"),
                    z2: 1
                };
            }(r, t, A), f = new a(t, d);
            i.each(s, f.add, f);
            this.group.add(f.getGroup());
            i.each(l, function(e) {
                t.get(e + ".show") && !n.scale.isBlank() && this["_" + e](t, r, A, h, c, u);
            }, this);
        }
    },
    _splitLine: function(t, e, n, a, o) {
        var s = t.getModel("splitLine").getModel("lineStyle"), l = s.get("color"), c = 0;
        l = l instanceof Array ? l : [
            l
        ];
        for(var u = [], A = 0; A < o.length; A++){
            var h = c++ % l.length;
            u[h] = u[h] || [];
            u[h].push(new r.Circle({
                shape: {
                    cx: e.cx,
                    cy: e.cy,
                    r: o[A].coord
                }
            }));
        }
        for(A = 0; A < u.length; A++)this.group.add(r.mergePath(u[A], {
            style: i.defaults({
                stroke: l[A % l.length],
                fill: null
            }, s.getLineStyle()),
            silent: !0
        }));
    },
    _minorSplitLine: function(t, e, n, a, o, s) {
        if (s.length) {
            for(var l = t.getModel("minorSplitLine").getModel("lineStyle"), c = [], u = 0; u < s.length; u++)for(var A = 0; A < s[u].length; A++)c.push(new r.Circle({
                shape: {
                    cx: e.cx,
                    cy: e.cy,
                    r: s[u][A].coord
                }
            }));
            this.group.add(r.mergePath(c, {
                style: i.defaults({
                    fill: null
                }, l.getLineStyle()),
                silent: !0
            }));
        }
    },
    _splitArea: function(t, e, n, a, o) {
        if (o.length) {
            var s = t.getModel("splitArea").getModel("areaStyle"), l = s.get("color"), c = 0;
            l = l instanceof Array ? l : [
                l
            ];
            for(var u = [], A = o[0].coord, h = 1; h < o.length; h++){
                var d = c++ % l.length;
                u[d] = u[d] || [];
                u[d].push(new r.Sector({
                    shape: {
                        cx: e.cx,
                        cy: e.cy,
                        r0: A,
                        r: o[h].coord,
                        startAngle: 0,
                        endAngle: 2 * Math.PI
                    },
                    silent: !0
                }));
                A = o[h].coord;
            }
            for(h = 0; h < u.length; h++)this.group.add(r.mergePath(u[h], {
                style: i.defaults({
                    fill: l[h % l.length]
                }, s.getAreaStyle()),
                silent: !0
            }));
        }
    }
});
module.exports = c;
