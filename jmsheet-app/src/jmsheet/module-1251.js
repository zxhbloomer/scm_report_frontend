require("./module-51.js").__DEV__;
var i = require("./module-23.js"), r = require("./module-3.js"), a = require("./module-299.js"), o = require("./module-75.js"), s = [
    "#ddd"
];
function l(t, e) {
    return r.merge({
        brushType: t.brushType,
        brushMode: t.brushMode,
        transformable: t.transformable,
        brushStyle: new o(t.brushStyle).getItemStyle(),
        removeOnClick: t.removeOnClick,
        z: t.z
    }, e, !0);
}
var c = i.extendComponentModel({
    type: "brush",
    dependencies: [
        "geo",
        "grid",
        "xAxis",
        "yAxis",
        "parallel",
        "series"
    ],
    defaultOption: {
        toolbox: null,
        brushLink: null,
        seriesIndex: "all",
        geoIndex: null,
        xAxisIndex: null,
        yAxisIndex: null,
        brushType: "rect",
        brushMode: "single",
        transformable: !0,
        brushStyle: {
            borderWidth: 1,
            color: "rgba(120,140,180,0.3)",
            borderColor: "rgba(120,140,180,0.8)"
        },
        throttleType: "fixRate",
        throttleDelay: 0,
        removeOnClick: !0,
        z: 1e4
    },
    areas: [],
    brushType: null,
    brushOption: {},
    coordInfoList: [],
    optionUpdated: function(t, e) {
        var n = this.option;
        !e && a.replaceVisualOption(n, t, [
            "inBrush",
            "outOfBrush"
        ]);
        var i = n.inBrush = n.inBrush || {};
        n.outOfBrush = n.outOfBrush || {
            color: s
        };
        i.hasOwnProperty("liftZ") || (i.liftZ = 5);
    },
    setAreas: function(t) {
        t && (this.areas = r.map(t, function(t) {
            return l(this.option, t);
        }, this));
    },
    setBrushOption: function(t) {
        this.brushOption = l(this.option, t);
        this.brushType = this.brushOption.brushType;
    }
});
module.exports = c;
