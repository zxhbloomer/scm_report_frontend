var i = require("./module-80.js"), r = require("./module-132.js"), a = i.extend({
    type: "series.__base_bar__",
    getInitialData: function(t, e) {
        return r(this.getSource(), this, {
            useEncodeDefaulter: !0
        });
    },
    getMarkerPosition: function(t) {
        var e = this.coordinateSystem;
        if (e) {
            var n = e.dataToPoint(e.clampData(t)), i = this.getData(), r = i.getLayout("offset"), a = i.getLayout("size");
            return n[e.getBaseAxis().isHorizontal() ? 0 : 1] += r + a / 2, n;
        }
        return [
            NaN,
            NaN
        ];
    },
    defaultOption: {
        zlevel: 0,
        z: 2,
        coordinateSystem: "cartesian2d",
        legendHoverLink: !0,
        barMinHeight: 0,
        barMinAngle: 0,
        large: !1,
        largeThreshold: 400,
        progressive: 3e3,
        progressiveChunkMode: "mod",
        itemStyle: {},
        emphasis: {}
    }
});
module.exports = a;
