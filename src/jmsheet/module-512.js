var i = require("./module-3.js"), r = require("./module-79.js"), a = require("./module-292.js"), o = require("./module-201.js"), s = r.extend({
    type: "cartesian2dAxis",
    axis: null,
    init: function() {
        s.superApply(this, "init", arguments);
        this.resetRange();
    },
    mergeOption: function() {
        s.superApply(this, "mergeOption", arguments);
        this.resetRange();
    },
    restoreData: function() {
        s.superApply(this, "restoreData", arguments);
        this.resetRange();
    },
    getCoordSysModel: function() {
        return this.ecModel.queryComponents({
            mainType: "grid",
            index: this.option.gridIndex,
            id: this.option.gridId
        })[0];
    }
});
function l(t, e) {
    return e.type || (e.data ? "category" : "value");
}
i.merge(s.prototype, o);
var c = {
    offset: 0
};
a("x", s, l, c);
a("y", s, l, c);
var u = s;
module.exports = u;
