var i = require("./module-3.js"), r = require("./module-80.js"), a = require("./module-531.js").seriesModelMixin, o = r.extend({
    type: "series.candlestick",
    dependencies: [
        "xAxis",
        "yAxis",
        "grid"
    ],
    defaultValueDimensions: [
        {
            name: "open",
            defaultTooltip: !0
        },
        {
            name: "close",
            defaultTooltip: !0
        },
        {
            name: "lowest",
            defaultTooltip: !0
        },
        {
            name: "highest",
            defaultTooltip: !0
        }
    ],
    dimensions: null,
    defaultOption: {
        zlevel: 0,
        z: 2,
        coordinateSystem: "cartesian2d",
        legendHoverLink: !0,
        hoverAnimation: !0,
        layout: null,
        clip: !0,
        itemStyle: {
            color: "#c23531",
            color0: "#314656",
            borderWidth: 1,
            borderColor: "#c23531",
            borderColor0: "#314656"
        },
        emphasis: {
            itemStyle: {
                borderWidth: 2
            }
        },
        barMaxWidth: null,
        barMinWidth: null,
        barWidth: null,
        large: !0,
        largeThreshold: 600,
        progressive: 3e3,
        progressiveThreshold: 1e4,
        progressiveChunkMode: "mod",
        animationUpdate: !1,
        animationEasing: "linear",
        animationDuration: 300
    },
    getShadowDim: function() {
        return "open";
    },
    brushSelector: function(t, e, n) {
        var i = e.getItemLayout(t);
        return i && n.rect(i.brushRect);
    }
});
i.mixin(o, a, !0);
var s = o;
module.exports = s;
