import optionMapping from "../vendor/echarts-option-mapping.js";
var i = optionMapping([
    [
        "fill",
        "color"
    ],
    [
        "stroke",
        "borderColor"
    ],
    [
        "lineWidth",
        "borderWidth"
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
    ],
    [
        "textPosition"
    ],
    [
        "textAlign"
    ]
]), r = {
    getItemStyle: function(t, e) {
        var n = i(this, t, e), r = this.getBorderLineDash();
        return r && (n.lineDash = r), n;
    },
    getBorderLineDash: function() {
        var t = this.get("borderType");
        return "solid" === t || null == t ? null : "dashed" === t ? [
            5,
            5
        ] : [
            1,
            1
        ];
    }
};
export default r;
