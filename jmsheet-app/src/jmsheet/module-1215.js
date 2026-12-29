var i = require("./module-3.js"), r = require("./module-99.js"), a = require("./module-151.js"), o = (0, require("./module-47.js").makeInner)();
function s(t, e) {
    e = e || [
        0,
        360
    ];
    a.call(this, "angle", t, e);
    this.type = "category";
}
s.prototype = {
    constructor: s,
    pointToData: function(t, e) {
        return this.polar.pointToData(t, e)["radius" === this.dim ? 0 : 1];
    },
    dataToAngle: a.prototype.dataToCoord,
    angleToData: a.prototype.coordToData,
    calculateCategoryInterval: function() {
        var t = this, e = t.getLabelModel(), n = t.scale, i = n.getExtent(), a = n.count();
        if (i[1] - i[0] < 1) return 0;
        var s = i[0], l = t.dataToCoord(s + 1) - t.dataToCoord(s), c = Math.abs(l), u = r.getBoundingRect(s, e.getFont(), "center", "top"), A = Math.max(u.height, 7) / c;
        isNaN(A) && (A = 1 / 0);
        var h = Math.max(0, Math.floor(A)), d = o(t.model), f = d.lastAutoInterval, p = d.lastTickCount;
        return null != f && null != p && Math.abs(f - h) <= 1 && Math.abs(p - a) <= 1 && f > h ? h = f : (d.lastTickCount = a, d.lastAutoInterval = h), h;
    }
};
i.inherits(s, a);
var l = s;
module.exports = l;
