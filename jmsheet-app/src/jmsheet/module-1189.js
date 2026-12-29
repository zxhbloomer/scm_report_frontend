var i = require("./module-3.js"), r = require("./module-79.js"), a = require("./module-292.js"), o = require("./module-201.js"), s = r.extend({
    type: "singleAxis",
    layoutMode: "box",
    axis: null,
    coordinateSystem: null,
    getCoordSysModel: function() {
        return this;
    }
});
i.merge(s.prototype, o);
a("single", s, function(t, e) {
    return e.type || (e.data ? "category" : "value");
}, {
    left: "5%",
    top: "5%",
    right: "5%",
    bottom: "5%",
    type: "value",
    position: "bottom",
    orient: "horizontal",
    axisLine: {
        show: !0,
        lineStyle: {
            width: 1,
            type: "solid"
        }
    },
    tooltip: {
        show: !0
    },
    axisTick: {
        show: !0,
        length: 6,
        lineStyle: {
            width: 1
        }
    },
    axisLabel: {
        show: !0,
        interval: "auto"
    },
    splitLine: {
        show: !0,
        lineStyle: {
            type: "dashed",
            opacity: .2
        }
    }
});
var l = s;
module.exports = l;
