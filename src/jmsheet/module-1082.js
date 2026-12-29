require("./module-51.js").__DEV__;
var i = require("./module-23.js"), r = require("./module-3.js"), a = require("./module-152.js"), o = require("./module-32.js"), s = [
    "axisLine",
    "axisTickLabel",
    "axisName"
], l = i.extendComponentView({
    type: "radar",
    render: function(t, e, n) {
        this.group.removeAll();
        this._buildAxes(t);
        this._buildSplitLineAndArea(t);
    },
    _buildAxes: function(t) {
        var e = t.coordinateSystem, n = e.getIndicatorAxes(), i = r.map(n, function(t) {
            return new a(t.model, {
                position: [
                    e.cx,
                    e.cy
                ],
                rotation: t.angle,
                labelDirection: -1,
                tickDirection: -1,
                nameDirection: 1
            });
        });
        r.each(i, function(t) {
            r.each(s, t.add, t);
            this.group.add(t.getGroup());
        }, this);
    },
    _buildSplitLineAndArea: function(t) {
        var e = t.coordinateSystem, n = e.getIndicatorAxes();
        if (n.length) {
            var i = t.get("shape"), a = t.getModel("splitLine"), s = t.getModel("splitArea"), l = a.getModel("lineStyle"), c = s.getModel("areaStyle"), u = a.get("show"), A = s.get("show"), h = l.get("color"), d = c.get("color");
            h = r.isArray(h) ? h : [
                h
            ];
            d = r.isArray(d) ? d : [
                d
            ];
            var f = [], p = [];
            if ("circle" === i) for(var g = n[0].getTicksCoords(), v = e.cx, m = e.cy, y = 0; y < g.length; y++){
                if (u) f[k(f, h, y)].push(new o.Circle({
                    shape: {
                        cx: v,
                        cy: m,
                        r: g[y].coord
                    }
                }));
                if (A && y < g.length - 1) p[k(p, d, y)].push(new o.Ring({
                    shape: {
                        cx: v,
                        cy: m,
                        r0: g[y].coord,
                        r: g[y + 1].coord
                    }
                }));
            }
            else {
                var w, b = r.map(n, function(t, n) {
                    var i = t.getTicksCoords();
                    return w = null == w ? i.length - 1 : Math.min(i.length - 1, w), r.map(i, function(t) {
                        return e.coordToPoint(t.coord, n);
                    });
                }), x = [];
                for(y = 0; y <= w; y++){
                    for(var B = [], C = 0; C < n.length; C++)B.push(b[C][y]);
                    if (B[0] && B.push(B[0].slice()), u) f[k(f, h, y)].push(new o.Polyline({
                        shape: {
                            points: B
                        }
                    }));
                    if (A && x) p[k(p, d, y - 1)].push(new o.Polygon({
                        shape: {
                            points: B.concat(x)
                        }
                    }));
                    x = B.slice().reverse();
                }
            }
            var _ = l.getLineStyle(), S = c.getAreaStyle();
            r.each(p, function(t, e) {
                this.group.add(o.mergePath(t, {
                    style: r.defaults({
                        stroke: "none",
                        fill: d[e % d.length]
                    }, S),
                    silent: !0
                }));
            }, this);
            r.each(f, function(t, e) {
                this.group.add(o.mergePath(t, {
                    style: r.defaults({
                        fill: "none",
                        stroke: h[e % h.length]
                    }, _),
                    silent: !0
                }));
            }, this);
        }
        function k(t, e, n) {
            var i = n % e.length;
            return t[i] = t[i] || [], i;
        }
    }
});
module.exports = l;
