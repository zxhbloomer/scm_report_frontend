var i = require("./module-3.js"), r = require("./module-79.js"), a = require("./module-292.js"), o = require("./module-201.js"), s = r.extend({
    type: "polarAxis",
    axis: null,
    getCoordSysModel: function() {
        return this.ecModel.queryComponents({
            mainType: "polar",
            index: this.option.polarIndex,
            id: this.option.polarId
        })[0];
    }
});
i.merge(s.prototype, o);
var l = {
    splitNumber: 5
};
function c(t, e) {
    return e.type || (e.data ? "category" : "value");
}
a("angle", s, c, {
    startAngle: 90,
    clockwise: !0,
    splitNumber: 12,
    axisLabel: {
        rotate: !1
    }
});
a("radius", s, c, l);
