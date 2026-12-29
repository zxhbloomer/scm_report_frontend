var i = require("./module-202.js"), r = require("./module-80.js").extend({
    type: "series.gauge",
    getInitialData: function(t, e) {
        return i(this, [
            "value"
        ]);
    },
    defaultOption: {
        zlevel: 0,
        z: 2,
        center: [
            "50%",
            "50%"
        ],
        legendHoverLink: !0,
        radius: "75%",
        startAngle: 225,
        endAngle: -45,
        clockwise: !0,
        min: 0,
        max: 100,
        splitNumber: 10,
        axisLine: {
            show: !0,
            lineStyle: {
                color: [
                    [
                        .2,
                        "#91c7ae"
                    ],
                    [
                        .8,
                        "#63869e"
                    ],
                    [
                        1,
                        "#c23531"
                    ]
                ],
                width: 30
            }
        },
        splitLine: {
            show: !0,
            length: 30,
            lineStyle: {
                color: "#eee",
                width: 2,
                type: "solid"
            }
        },
        axisTick: {
            show: !0,
            splitNumber: 5,
            length: 8,
            lineStyle: {
                color: "#eee",
                width: 1,
                type: "solid"
            }
        },
        axisLabel: {
            show: !0,
            distance: 5,
            color: "auto"
        },
        pointer: {
            show: !0,
            length: "80%",
            width: 8
        },
        itemStyle: {
            color: "auto"
        },
        title: {
            show: !0,
            offsetCenter: [
                0,
                "-40%"
            ],
            color: "#333",
            fontSize: 15
        },
        detail: {
            show: !0,
            backgroundColor: "rgba(0,0,0,0)",
            borderWidth: 0,
            borderColor: "#ccc",
            width: 100,
            height: null,
            padding: [
                5,
                10
            ],
            offsetCenter: [
                0,
                "40%"
            ],
            color: "auto",
            fontSize: 30
        }
    }
});
module.exports = r;
