var i = require("./module-23.js");
require("./module-1217.js");
var r = i.extendComponentModel({
    type: "polar",
    dependencies: [
        "polarAxis",
        "angleAxis"
    ],
    coordinateSystem: null,
    findAxisModel: function(t) {
        var e;
        return this.ecModel.eachComponent(t, function(t) {
            t.getCoordSysModel() === this && (e = t);
        }, this), e;
    },
    defaultOption: {
        zlevel: 0,
        z: 0,
        center: [
            "50%",
            "50%"
        ],
        radius: "80%"
    }
});
module.exports = r;
