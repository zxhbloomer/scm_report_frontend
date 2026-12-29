import * as i from "./zrender-util.js";
import r from "./zrender-bounding-rect.js";
import a from "./echarts-cartesian-axis-collection.js";
function o(t) {
    a.call(this, t);
}
o.prototype = {
    constructor: o,
    type: "cartesian2d",
    dimensions: [
        "x",
        "y"
    ],
    getBaseAxis: function() {
        return this.getAxesByScale("ordinal")[0] || this.getAxesByScale("time")[0] || this.getAxis("x");
    },
    containPoint: function(t) {
        var e = this.getAxis("x"), n = this.getAxis("y");
        return e.contain(e.toLocalCoord(t[0])) && n.contain(n.toLocalCoord(t[1]));
    },
    containData: function(t) {
        return this.getAxis("x").containData(t[0]) && this.getAxis("y").containData(t[1]);
    },
    dataToPoint: function(t, e, n) {
        var i = this.getAxis("x"), r = this.getAxis("y");
        return (n = n || [])[0] = i.toGlobalCoord(i.dataToCoord(t[0])), n[1] = r.toGlobalCoord(r.dataToCoord(t[1])), n;
    },
    clampData: function(t, e) {
        var n = this.getAxis("x").scale, i = this.getAxis("y").scale, r = n.getExtent(), a = i.getExtent(), o = n.parse(t[0]), s = i.parse(t[1]);
        return (e = e || [])[0] = Math.min(Math.max(Math.min(r[0], r[1]), o), Math.max(r[0], r[1])), e[1] = Math.min(Math.max(Math.min(a[0], a[1]), s), Math.max(a[0], a[1])), e;
    },
    pointToData: function(t, e) {
        var n = this.getAxis("x"), i = this.getAxis("y");
        return (e = e || [])[0] = n.coordToData(n.toLocalCoord(t[0])), e[1] = i.coordToData(i.toLocalCoord(t[1])), e;
    },
    getOtherAxis: function(t) {
        return this.getAxis("x" === t.dim ? "y" : "x");
    },
    getArea: function() {
        var t = this.getAxis("x").getGlobalExtent(), e = this.getAxis("y").getGlobalExtent(), n = Math.min(t[0], t[1]), i = Math.min(e[0], e[1]), a = Math.max(t[0], t[1]) - n, o = Math.max(e[0], e[1]) - i;
        return new r(n, i, a, o);
    }
};
i.inherits(o, a);
var s = o;
export default s;
