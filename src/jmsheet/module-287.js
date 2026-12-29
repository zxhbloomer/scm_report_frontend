var i = require("./module-172.js"), r = require("./module-235.js"), a = require("./module-130.js"), o = function() {
    this.group = new i;
    this.uid = r.getUID("viewComponent");
}, s = o.prototype = {
    constructor: o,
    init: function(t, e) {},
    render: function(t, e, n, i) {},
    dispose: function() {},
    filterForExposedEvent: null
};
s.updateView = s.updateLayout = s.updateVisual = function(t, e, n, i) {};
a.enableClassExtend(o);
a.enableClassManagement(o, {
    registerWhenExtend: !0
});
var l = o;
module.exports = l;
