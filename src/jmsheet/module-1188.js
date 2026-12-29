var i = require("./module-3.js"), r = require("./module-152.js"), a = require("./module-32.js"), o = require("./module-536.js"), s = require("./module-177.js"), l = require("./module-515.js"), c = l.rectCoordAxisBuildSplitArea, u = l.rectCoordAxisHandleRemove, A = [
    "axisLine",
    "axisTickLabel",
    "axisName"
], h = [
    "splitArea",
    "splitLine"
], d = s.extend({
    type: "singleAxis",
    axisPointerClass: "SingleAxisPointer",
    render: function(t, e, n, s) {
        var l = this.group;
        l.removeAll();
        var c = this._axisGroup;
        this._axisGroup = new a.Group;
        var u = o.layout(t), f = new r(t, u);
        i.each(A, f.add, f);
        l.add(this._axisGroup);
        l.add(f.getGroup());
        i.each(h, function(e) {
            t.get(e + ".show") && this["_" + e](t);
        }, this);
        a.groupTransition(c, this._axisGroup, t);
        d.superCall(this, "render", t, e, n, s);
    },
    remove: function() {
        u(this);
    },
    _splitLine: function(t) {
        var e = t.axis;
        if (!e.scale.isBlank()) {
            var n = t.getModel("splitLine"), i = n.getModel("lineStyle"), r = i.get("width"), o = i.get("color");
            o = o instanceof Array ? o : [
                o
            ];
            for(var s = t.coordinateSystem.getRect(), l = e.isHorizontal(), c = [], u = 0, A = e.getTicksCoords({
                tickModel: n
            }), h = [], d = [], f = 0; f < A.length; ++f){
                var p = e.toGlobalCoord(A[f].coord);
                l ? (h[0] = p, h[1] = s.y, d[0] = p, d[1] = s.y + s.height) : (h[0] = s.x, h[1] = p, d[0] = s.x + s.width, d[1] = p);
                var g = u++ % o.length;
                c[g] = c[g] || [];
                c[g].push(new a.Line({
                    subPixelOptimize: !0,
                    shape: {
                        x1: h[0],
                        y1: h[1],
                        x2: d[0],
                        y2: d[1]
                    },
                    style: {
                        lineWidth: r
                    },
                    silent: !0
                }));
            }
            for(f = 0; f < c.length; ++f)this.group.add(a.mergePath(c[f], {
                style: {
                    stroke: o[f % o.length],
                    lineDash: i.getLineDash(r),
                    lineWidth: r
                },
                silent: !0
            }));
        }
    },
    _splitArea: function(t) {
        c(this, this._axisGroup, t, t);
    }
}), f = d;
module.exports = f;
