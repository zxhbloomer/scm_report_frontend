var i = require("./module-132.js"), r = require("./module-80.js").extend({
    type: "series.scatter",
    dependencies: [
        "grid",
        "polar",
        "geo",
        "singleAxis",
        "calendar"
    ],
    getInitialData: function(t, e) {
        return i(this.getSource(), this, {
            useEncodeDefaulter: !0
        });
    },
    brushSelector: "point",
    getProgressive: function() {
        var t = this.option.progressive;
        return null == t ? this.option.large ? 5e3 : this.get("progressive") : t;
    },
    getProgressiveThreshold: function() {
        var t = this.option.progressiveThreshold;
        return null == t ? this.option.large ? 1e4 : this.get("progressiveThreshold") : t;
    },
    defaultOption: {
        coordinateSystem: "cartesian2d",
        zlevel: 0,
        z: 2,
        legendHoverLink: !0,
        hoverAnimation: !0,
        symbolSize: 10,
        large: !1,
        largeThreshold: 2e3,
        itemStyle: {
            opacity: .8
        },
        clip: !0
    }
});
module.exports = r;
