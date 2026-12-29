require("./module-51.js").__DEV__;
var i = require("./module-132.js"), r = require("./module-80.js").extend({
    type: "series.line",
    dependencies: [
        "grid",
        "polar"
    ],
    getInitialData: function(t, e) {
        return i(this.getSource(), this, {
            useEncodeDefaulter: !0
        });
    },
    defaultOption: {
        zlevel: 0,
        z: 2,
        coordinateSystem: "cartesian2d",
        legendHoverLink: !0,
        hoverAnimation: !0,
        clip: !0,
        label: {
            position: "top"
        },
        lineStyle: {
            width: 2,
            type: "solid"
        },
        step: !1,
        smooth: !1,
        smoothMonotone: null,
        symbol: "emptyCircle",
        symbolSize: 4,
        symbolRotate: null,
        showSymbol: !0,
        showAllSymbol: "auto",
        connectNulls: !1,
        sampling: "none",
        animationEasing: "linear",
        progressive: 0,
        hoverLayerThreshold: 1 / 0
    }
});
module.exports = r;
