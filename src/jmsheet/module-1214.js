var i = require("./module-3.js"), r = require("./module-151.js");
function a(t, e) {
    r.call(this, "radius", t, e);
    this.type = "category";
}
a.prototype = {
    constructor: a,
    pointToData: function(t, e) {
        return this.polar.pointToData(t, e)["radius" === this.dim ? 0 : 1];
    },
    dataToRadius: r.prototype.dataToCoord,
    radiusToData: r.prototype.coordToData
};
i.inherits(a, r);
var o = a;
module.exports = o;
