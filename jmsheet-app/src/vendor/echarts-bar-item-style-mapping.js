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
        "stroke",
        "barBorderColor"
    ],
    [
        "lineWidth",
        "barBorderWidth"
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
    getBarItemStyle: function(t) {
        var e = i(this, t);
        if (this.getBorderLineDash) {
            var n = this.getBorderLineDash();
            n && (e.lineDash = n);
        }
        return e;
    }
};
export default r;
