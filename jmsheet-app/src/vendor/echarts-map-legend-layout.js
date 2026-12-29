import * as i from "../vendor/zrender-util.js";
var exported = function(t) {
    var e = {};
    t.eachSeriesByType("map", function(n) {
        var r = n.getMapType();
        if (!n.getHostGeoModel() && !e[r]) {
            var a = {};
            i.each(n.seriesGroup, function(e) {
                var n = e.coordinateSystem, i = e.originalData;
                e.get("showLegendSymbol") && t.getComponent("legend") && i.each(i.mapDimension("value"), function(t, e) {
                    var r = i.getName(e), o = n.getRegion(r);
                    if (o && !isNaN(t)) {
                        var s = a[r] || 0, l = n.dataToPoint(o.center);
                        a[r] = s + 1;
                        i.setItemLayout(e, {
                            point: l,
                            offset: s
                        });
                    }
                });
            });
            var o = n.getData();
            o.each(function(t) {
                var e = o.getName(t), n = o.getItemLayout(t) || {};
                n.showLabel = !a[e];
                o.setItemLayout(t, n);
            });
            e[r] = !0;
        }
    });
};

export default exported;
