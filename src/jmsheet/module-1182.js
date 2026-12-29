var i = require("./module-516.js").extend({
    type: "series.pictorialBar",
    dependencies: [
        "grid"
    ],
    defaultOption: {
        symbol: "circle",
        symbolSize: null,
        symbolRotate: null,
        symbolPosition: null,
        symbolOffset: null,
        symbolMargin: null,
        symbolRepeat: !1,
        symbolRepeatDirection: "end",
        symbolClip: !1,
        symbolBoundingData: null,
        symbolPatternSize: 400,
        barGap: "-100%",
        progressive: 0,
        hoverAnimation: !1
    },
    getInitialData: function(t) {
        return t.stack = null, i.superApply(this, "getInitialData", arguments);
    }
}), r = i;
module.exports = r;
