var i = require("./module-3.js"), r = require("./module-239.js"), a = require("./module-38.js"), o = require("./module-104.js"), s = require("./module-379.js");
function l(t, e, n) {
    var i = e.coordinateSystem;
    t.each(function(r) {
        var o, s = t.getItemModel(r), l = a.parsePercent(s.get("x"), n.getWidth()), c = a.parsePercent(s.get("y"), n.getHeight());
        if (isNaN(l) || isNaN(c)) {
            if (e.getMarkerPosition) o = e.getMarkerPosition(t.getValues(t.dimensions, r));
            else if (i) {
                var u = t.get(i.dimensions[0], r), A = t.get(i.dimensions[1], r);
                o = i.dataToPoint([
                    u,
                    A
                ]);
            }
        } else o = [
            l,
            c
        ];
        isNaN(l) || (o[0] = l);
        isNaN(c) || (o[1] = c);
        t.setItemLayout(r, o);
    });
}
var c = require("./module-380.js").extend({
    type: "markPoint",
    updateTransform: function(t, e, n) {
        e.eachSeries(function(t) {
            var e = t.markPointModel;
            e && (l(e.getData(), t, n), this.markerGroupMap.get(t.id).updateLayout(e));
        }, this);
    },
    renderSeries: function(t, e, n, a) {
        var c = t.coordinateSystem, u = t.id, A = t.getData(), h = this.markerGroupMap, d = h.get(u) || h.set(u, new r), f = function(t, e, n) {
            var r;
            r = t ? i.map(t && t.dimensions, function(t) {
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
            var a = new o(r, n), l = i.map(n.get("data"), i.curry(s.dataTransform, e));
            t && (l = i.filter(l, i.curry(s.dataFilter, t)));
            return a.initData(l, null, t ? s.dimValueGetter : function(t) {
                return t.value;
            }), a;
        }(c, t, e);
        e.setData(f);
        l(e.getData(), t, a);
        f.each(function(t) {
            var n = f.getItemModel(t), r = n.getShallow("symbol"), a = n.getShallow("symbolSize"), o = n.getShallow("symbolRotate"), s = i.isFunction(r), l = i.isFunction(a), c = i.isFunction(o);
            if (s || l || c) {
                var u = e.getRawValue(t), h = e.getDataParams(t);
                s && (r = r(u, h));
                l && (a = a(u, h));
                c && (o = o(u, h));
            }
            f.setItemVisual(t, {
                symbol: r,
                symbolSize: a,
                symbolRotate: o,
                color: n.get("itemStyle.color") || A.getVisual("color")
            });
        });
        d.updateData(f);
        this.group.add(d.group);
        f.eachItemGraphicEl(function(t) {
            t.traverse(function(t) {
                t.dataModel = e;
            });
        });
        d.__keep = !0;
        d.group.silent = e.get("silent") || t.get("silent");
    }
});
module.exports = c;
