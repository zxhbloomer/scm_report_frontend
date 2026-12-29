require("./module-512.js");
var i = require("./module-79.js").extend({
    type: "grid",
    dependencies: [
        "xAxis",
        "yAxis"
    ],
    layoutMode: "box",
    coordinateSystem: null,
    defaultOption: {
        show: !1,
        zlevel: 0,
        z: 0,
        left: "10%",
        top: 60,
        right: "10%",
        bottom: 60,
        containLabel: !1,
        backgroundColor: "rgba(0,0,0,0)",
        borderWidth: 1,
        borderColor: "#ccc"
    }
});
module.exports = i;
