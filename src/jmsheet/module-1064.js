var i = require("./module-516.js").extend({
    type: "series.bar",
    dependencies: [
        "grid",
        "polar"
    ],
    brushSelector: "rect",
    getProgressive: function() {
        return !!this.get("large") && this.get("progressive");
    },
    getProgressiveThreshold: function() {
        var t = this.get("progressiveThreshold"), e = this.get("largeThreshold");
        return e > t && (t = e), t;
    },
    defaultOption: {
        clip: !0,
        roundCap: !1,
        showBackground: !1,
        backgroundStyle: {
            color: "rgba(180, 180, 180, 0.2)",
            borderColor: null,
            borderWidth: 0,
            borderType: "solid",
            borderRadius: 0,
            shadowBlur: 0,
            shadowColor: null,
            shadowOffsetX: 0,
            shadowOffsetY: 0,
            opacity: 1
        }
    }
});
module.exports = i;
