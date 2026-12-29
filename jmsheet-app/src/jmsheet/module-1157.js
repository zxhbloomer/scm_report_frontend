var i = require("./module-3.js"), r = require("./module-80.js"), a = require("./module-531.js").seriesModelMixin, o = r.extend({
    type: "series.boxplot",
    dependencies: [
        "xAxis",
        "yAxis",
        "grid"
    ],
    defaultValueDimensions: [
        {
            name: "min",
            defaultTooltip: !0
        },
        {
            name: "Q1",
            defaultTooltip: !0
        },
        {
            name: "median",
            defaultTooltip: !0
        },
        {
            name: "Q3",
            defaultTooltip: !0
        },
        {
            name: "max",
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
        boxWidth: [
            7,
            50
        ],
        itemStyle: {
            color: "#fff",
            borderWidth: 1
        },
        emphasis: {
            itemStyle: {
                borderWidth: 2,
                shadowBlur: 5,
                shadowOffsetX: 2,
                shadowOffsetY: 2,
                shadowColor: "rgba(0,0,0,0.4)"
            }
        },
        animationEasing: "elasticOut",
        animationDuration: 800
    }
});
i.mixin(o, a, !0);
var s = o;
module.exports = s;
