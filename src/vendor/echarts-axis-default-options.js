import * as i from "./zrender-util.js";
var r = {
    show: !0,
    zlevel: 0,
    z: 0,
    inverse: !1,
    name: "",
    nameLocation: "end",
    nameRotate: null,
    nameTruncate: {
        maxWidth: null,
        ellipsis: "...",
        placeholder: "."
    },
    nameTextStyle: {},
    nameGap: 15,
    silent: !1,
    triggerEvent: !1,
    tooltip: {
        show: !1
    },
    axisPointer: {},
    axisLine: {
        show: !0,
        onZero: !0,
        onZeroAxisIndex: null,
        lineStyle: {
            color: "#333",
            width: 1,
            type: "solid"
        },
        symbol: [
            "none",
            "none"
        ],
        symbolSize: [
            10,
            15
        ]
    },
    axisTick: {
        show: !0,
        inside: !1,
        length: 5,
        lineStyle: {
            width: 1
        }
    },
    axisLabel: {
        show: !0,
        inside: !1,
        rotate: 0,
        showMinLabel: null,
        showMaxLabel: null,
        margin: 8,
        fontSize: 12
    },
    splitLine: {
        show: !0,
        lineStyle: {
            color: [
                "#ccc"
            ],
            width: 1,
            type: "solid"
        }
    },
    splitArea: {
        show: !1,
        areaStyle: {
            color: [
                "rgba(250,250,250,0.3)",
                "rgba(200,200,200,0.3)"
            ]
        }
    }
}, a = {};
a.categoryAxis = i.merge({
    boundaryGap: !0,
    deduplication: null,
    splitLine: {
        show: !1
    },
    axisTick: {
        alignWithLabel: !1,
        interval: "auto"
    },
    axisLabel: {
        interval: "auto"
    }
}, r);
a.valueAxis = i.merge({
    boundaryGap: [
        0,
        0
    ],
    splitNumber: 5,
    minorTick: {
        show: !1,
        splitNumber: 5,
        length: 3,
        lineStyle: {}
    },
    minorSplitLine: {
        show: !1,
        lineStyle: {
            color: "#eee",
            width: 1
        }
    }
}, r);
a.timeAxis = i.defaults({
    scale: !0,
    min: "dataMin",
    max: "dataMax"
}, a.valueAxis);
a.logAxis = i.defaults({
    scale: !0,
    logBase: 10
}, a.valueAxis);
var o = a;
export default o;
