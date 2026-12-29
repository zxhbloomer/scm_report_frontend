import optionMapping from "./echarts-option-mapping.js";
var i = optionMapping([
    [
        "fill",
        "color"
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
        "opacity"
    ],
    [
        "shadowColor"
    ]
]), r = {
    getAreaStyle: function(t, e) {
        return i(this, t, e);
    }
};
export default r;
