var i = require("./module-80.js"), r = require("./module-132.js"), a = require("./module-109.js"), o = i.extend({
    type: "series.heatmap",
    getInitialData: function(t, e) {
        return r(this.getSource(), this, {
            generateCoord: "value"
        });
    },
    preventIncremental: function() {
        var t = a.get(this.get("coordinateSystem"));
        if (t && t.dimensions) return "lng" === t.dimensions[0] && "lat" === t.dimensions[1];
    },
    defaultOption: {
        coordinateSystem: "cartesian2d",
        zlevel: 0,
        z: 2,
        geoIndex: 0,
        blurSize: 30,
        pointSize: 20,
        maxOpacity: 1,
        minOpacity: 0
    }
});
module.exports = o;
