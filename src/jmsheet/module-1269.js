var i = require("./module-378.js").extend({
    type: "markLine",
    defaultOption: {
        zlevel: 0,
        z: 5,
        symbol: [
            "circle",
            "arrow"
        ],
        symbolSize: [
            8,
            16
        ],
        precision: 2,
        tooltip: {
            trigger: "item"
        },
        label: {
            show: !0,
            position: "end",
            distance: 5
        },
        lineStyle: {
            type: "dashed"
        },
        emphasis: {
            label: {
                show: !0
            },
            lineStyle: {
                width: 3
            }
        },
        animationEasing: "linear"
    }
});
module.exports = i;
