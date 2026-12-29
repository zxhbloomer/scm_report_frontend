var i = require("./module-3.js"), r = require("./module-151.js"), a = function(t, e, n, i, a) {
    r.call(this, t, e, n);
    this.type = i || "value";
    this.position = a || "bottom";
};
a.prototype = {
    constructor: a,
    index: 0,
    getAxesOnZeroOf: null,
    model: null,
    isHorizontal: function() {
        var t = this.position;
        return "top" === t || "bottom" === t;
    },
    getGlobalExtent: function(t) {
        var e = this.getExtent();
        return e[0] = this.toGlobalCoord(e[0]), e[1] = this.toGlobalCoord(e[1]), t && e[0] > e[1] && e.reverse(), e;
    },
    getOtherAxis: function() {
        this.grid.getOtherAxis();
    },
    pointToData: function(t, e) {
        return this.coordToData(this.toLocalCoord(t["x" === this.dim ? 0 : 1]), e);
    },
    toLocalCoord: null,
    toGlobalCoord: null
};
i.inherits(a, r);
var o = a;
module.exports = o;
