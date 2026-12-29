var i = require("./module-3.js"), r = require("./module-151.js"), a = function(t, e, n, i, a) {
    r.call(this, t, e, n);
    this.type = i || "value";
    this.axisIndex = a;
};
a.prototype = {
    constructor: a,
    model: null,
    isHorizontal: function() {
        return "horizontal" !== this.coordinateSystem.getModel().get("layout");
    }
};
i.inherits(a, r);
var o = a;
module.exports = o;
