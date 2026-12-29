var i = require("./module-3.js"), r = require("./module-151.js"), a = function(t, e, n, i, a) {
    r.call(this, t, e, n);
    this.type = i || "value";
    this.position = a || "bottom";
    this.orient = null;
};
a.prototype = {
    constructor: a,
    model: null,
    isHorizontal: function() {
        var t = this.position;
        return "top" === t || "bottom" === t;
    },
    pointToData: function(t, e) {
        return this.coordinateSystem.pointToData(t, e)[0];
    },
    toGlobalCoord: null,
    toLocalCoord: null
};
i.inherits(a, r);
var o = a;
module.exports = o;
