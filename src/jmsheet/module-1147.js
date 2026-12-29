var i = require("./module-3.js"), r = i.each, a = i.createHashMap, o = require("./module-80.js"), s = require("./module-132.js"), l = o.extend({
    type: "series.parallel",
    dependencies: [
        "parallel"
    ],
    visualColorAccessPath: "lineStyle.color",
    getInitialData: function(t, e) {
        var n = this.getSource();
        return function(t, e) {
            if (t.encodeDefine) return;
            var n = e.ecModel.getComponent("parallel", e.get("parallelIndex"));
            if (!n) return;
            var i = t.encodeDefine = a();
            r(n.dimensions, function(t) {
                var e = +t.replace("dim", "");
                i.set(t, e);
            });
        }(n, this), s(n, this);
    },
    getRawIndicesByActiveState: function(t) {
        var e = this.coordinateSystem, n = this.getData(), i = [];
        return e.eachActiveState(n, function(e, r) {
            t === e && i.push(n.getRawIndex(r));
        }), i;
    },
    defaultOption: {
        zlevel: 0,
        z: 2,
        coordinateSystem: "parallel",
        parallelIndex: 0,
        label: {
            show: !1
        },
        inactiveOpacity: .05,
        activeOpacity: 1,
        lineStyle: {
            width: 1,
            opacity: .45,
            type: "solid"
        },
        emphasis: {
            label: {
                show: !1
            }
        },
        progressive: 500,
        smooth: !1,
        animationEasing: "linear"
    }
});
module.exports = l;
