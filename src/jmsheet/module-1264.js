var i = require("./module-3.js"), r = require("./module-151.js"), a = function(t, e, n, i) {
    r.call(this, t, e, n);
    this.type = i || "value";
    this.model = null;
};
a.prototype = {
    constructor: a,
    getLabelModel: function() {
        return this.model.getModel("label");
    },
    isHorizontal: function() {
        return "horizontal" === this.model.get("orient");
    }
};
i.inherits(a, r);
var o = a;
module.exports = o;
