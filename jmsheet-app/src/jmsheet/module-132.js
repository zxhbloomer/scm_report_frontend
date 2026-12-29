var i = require("./module-3.js"), r = require("./module-104.js"), a = require("./module-200.js"), o = require("./module-237.js").SOURCE_FORMAT_ORIGINAL, s = require("./module-238.js").getDimensionTypeByAxis, l = require("./module-47.js").getDataItemValue, c = require("./module-109.js"), u = require("./module-1048.js").getCoordSysInfoBySeries, A = require("./module-236.js"), h = require("./module-117.js").enableDataStack, d = require("./module-131.js").makeSeriesEncodeForAxisCoordSys;
var f = function(t, e, n) {
    n = n || {};
    A.isInstance(t) || (t = A.seriesDataToSource(t));
    var f, p = e.get("coordinateSystem"), g = c.get(p), v = u(e);
    v && (f = i.map(v.coordSysDims, function(t) {
        var e = {
            name: t
        }, n = v.axisMap.get(t);
        if (n) {
            var i = n.get("type");
            e.type = s(i);
        }
        return e;
    }));
    f || (f = g && (g.getDimensionsInfo ? g.getDimensionsInfo() : g.dimensions.slice()) || [
        "x",
        "y"
    ]);
    var m, y, w = a(t, {
        coordDimensions: f,
        generateCoord: n.generateCoord,
        encodeDefaulter: n.useEncodeDefaulter ? i.curry(d, f, e) : null
    });
    v && i.each(w, function(t, e) {
        var n = t.coordDim, i = v.categoryAxisMap.get(n);
        i && (null == m && (m = e), t.ordinalMeta = i.getOrdinalMeta());
        null != t.otherDims.itemName && (y = !0);
    });
    y || null == m || (w[m].otherDims.itemName = 0);
    var b = h(e, w), x = new r(w, e);
    x.setCalculationInfo(b);
    var B = null != m && function(t) {
        if (t.sourceFormat === o) {
            var e = function(t) {
                var e = 0;
                for(; e < t.length && null == t[e];)e++;
                return t[e];
            }(t.data || []);
            return null != e && !i.isArray(l(e));
        }
    }(t) ? function(t, e, n, i) {
        return i === m ? n : this.defaultDimValueGetter(t, e, n, i);
    } : null;
    return x.hasItemOption = !1, x.initData(t, null, B), x;
};
module.exports = f;
