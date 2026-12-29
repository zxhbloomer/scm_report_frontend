var i = require("./module-3.js"), r = require("./module-32.js"), a = require("./module-152.js"), o = require("./module-177.js"), s = require("./module-514.js"), l = require("./module-515.js"), c = l.rectCoordAxisBuildSplitArea, u = l.rectCoordAxisHandleRemove, A = [
    "axisLine",
    "axisTickLabel",
    "axisName"
], h = [
    "splitArea",
    "splitLine",
    "minorSplitLine"
], d = o.extend({
    type: "cartesianAxis",
    axisPointerClass: "CartesianAxisPointer",
    render: function(t, e, n, o) {
        this.group.removeAll();
        var l = this._axisGroup;
        if (this._axisGroup = new r.Group, this.group.add(this._axisGroup), t.get("show")) {
            var c = t.getCoordSysModel(), u = s.layout(c, t), f = new a(t, u);
            i.each(A, f.add, f);
            this._axisGroup.add(f.getGroup());
            i.each(h, function(e) {
                t.get(e + ".show") && this["_" + e](t, c);
            }, this);
            r.groupTransition(l, this._axisGroup, t);
            d.superCall(this, "render", t, e, n, o);
        }
    },
    remove: function() {
        u(this);
    },
    _splitLine: function(t, e) {
        var n = t.axis;
        if (!n.scale.isBlank()) {
            var a = t.getModel("splitLine"), o = a.getModel("lineStyle"), s = o.get("color");
            s = i.isArray(s) ? s : [
                s
            ];
            for(var l = e.coordinateSystem.getRect(), c = n.isHorizontal(), u = 0, A = n.getTicksCoords({
                tickModel: a
            }), h = [], d = [], f = o.getLineStyle(), p = 0; p < A.length; p++){
                var g = n.toGlobalCoord(A[p].coord);
                c ? (h[0] = g, h[1] = l.y, d[0] = g, d[1] = l.y + l.height) : (h[0] = l.x, h[1] = g, d[0] = l.x + l.width, d[1] = g);
                var v = u++ % s.length, m = A[p].tickValue;
                this._axisGroup.add(new r.Line({
                    anid: null != m ? "line_" + A[p].tickValue : null,
                    subPixelOptimize: !0,
                    shape: {
                        x1: h[0],
                        y1: h[1],
                        x2: d[0],
                        y2: d[1]
                    },
                    style: i.defaults({
                        stroke: s[v]
                    }, f),
                    silent: !0
                }));
            }
        }
    },
    _minorSplitLine: function(t, e) {
        var n = t.axis, i = t.getModel("minorSplitLine").getModel("lineStyle"), a = e.coordinateSystem.getRect(), o = n.isHorizontal(), s = n.getMinorTicksCoords();
        if (s.length) for(var l = [], c = [], u = i.getLineStyle(), A = 0; A < s.length; A++)for(var h = 0; h < s[A].length; h++){
            var d = n.toGlobalCoord(s[A][h].coord);
            o ? (l[0] = d, l[1] = a.y, c[0] = d, c[1] = a.y + a.height) : (l[0] = a.x, l[1] = d, c[0] = a.x + a.width, c[1] = d);
            this._axisGroup.add(new r.Line({
                anid: "minor_line_" + s[A][h].tickValue,
                subPixelOptimize: !0,
                shape: {
                    x1: l[0],
                    y1: l[1],
                    x2: c[0],
                    y2: c[1]
                },
                style: u,
                silent: !0
            }));
        }
    },
    _splitArea: function(t, e) {
        c(this, this._axisGroup, t, e);
    }
});
d.extend({
    type: "xAxis"
});
d.extend({
    type: "yAxis"
});
