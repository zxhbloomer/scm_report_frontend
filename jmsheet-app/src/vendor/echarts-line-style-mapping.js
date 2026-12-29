import optionMapping from "./echarts-option-mapping.js";
var i = optionMapping([
    [
        "lineWidth",
        "width"
    ],
    [
        "stroke",
        "color"
    ],
    [
        "opacity"
    ],
    [
        "shadowBlur"
    ],
    [
        "shadowOffsetX"
    ],
    [
        "shadowOffsetY"
    ],
    [
        "shadowColor"
    ]
]), r = {
    getLineStyle: function(t) {
        var e = i(this, t);
        return e.lineDash = this.getLineDash(e.lineWidth), e;
    },
    getLineDash: function(t) {
        null == t && (t = 1);
        var e = this.get("type"), n = Math.max(t, 2), i = 4 * t;
        return "solid" !== e && null != e && ("dashed" === e ? [
            i,
            i
        ] : [
            n,
            n
        ]);
    }
};
export default r;
