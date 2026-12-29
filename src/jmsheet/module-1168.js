var i = require("./module-132.js"), r = require("./module-80.js").extend({
    type: "series.effectScatter",
    dependencies: [
        "grid",
        "polar"
    ],
    getInitialData: function(t, e) {
        return i(this.getSource(), this, {
            useEncodeDefaulter: !0
        });
    },
    brushSelector: "point",
    defaultOption: {
        coordinateSystem: "cartesian2d",
        zlevel: 0,
        z: 2,
        legendHoverLink: !0,
        effectType: "ripple",
        progressive: 0,
        showEffectOn: "render",
        rippleEffect: {
            period: 4,
            scale: 2.5,
            brushType: "fill"
        },
        symbolSize: 10
    }
});
module.exports = r;
