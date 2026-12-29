import * as i from "../vendor/zrender-util.js";
var exported = function(t) {
    var e = {};
    t.eachSeriesByType("map", function(t) {
        var n = t.getHostGeoModel(), i = n ? "o" + n.id : "i" + t.getMapType();
        (e[i] = e[i] || []).push(t);
    });
    i.each(e, function(t, e) {
        for(var n, r, a, o = (n = i.map(t, function(t) {
            return t.getData();
        }), r = t[0].get("mapValueCalculation"), a = {}, i.each(n, function(t) {
            t.each(t.mapDimension("value"), function(e, n) {
                var i = "ec-" + t.getName(n);
                a[i] = a[i] || [];
                isNaN(e) || a[i].push(e);
            });
        }), n[0].map(n[0].mapDimension("value"), function(t, e) {
            for(var i = "ec-" + n[0].getName(e), o = 0, s = 1 / 0, l = -1 / 0, c = a[i].length, u = 0; u < c; u++)s = Math.min(s, a[i][u]), l = Math.max(l, a[i][u]), o += a[i][u];
            return 0 === c ? NaN : "min" === r ? s : "max" === r ? l : "average" === r ? o / c : o;
        })), s = 0; s < t.length; s++)t[s].originalData = t[s].getData();
        for(s = 0; s < t.length; s++)t[s].seriesGroup = t, t[s].needsDrawMap = 0 === s && !t[s].getHostGeoModel(), t[s].setData(o.cloneShallow()), t[s].mainSeries = t[0];
    });
};

export default exported;
