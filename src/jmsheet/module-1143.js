var i = require("./module-3.js"), r = require("./module-79.js"), a = require("./module-197.js"), o = require("./module-292.js"), s = require("./module-38.js"), l = require("./module-201.js"), c = r.extend({
    type: "baseParallelAxis",
    axis: null,
    activeIntervals: [],
    getAreaSelectStyle: function() {
        return a([
            [
                "fill",
                "color"
            ],
            [
                "lineWidth",
                "borderWidth"
            ],
            [
                "stroke",
                "borderColor"
            ],
            [
                "width",
                "width"
            ],
            [
                "opacity",
                "opacity"
            ]
        ])(this.getModel("areaSelectStyle"));
    },
    setActiveIntervals: function(t) {
        var e = this.activeIntervals = i.clone(t);
        if (e) for(var n = e.length - 1; n >= 0; n--)s.asc(e[n]);
    },
    getActiveState: function(t) {
        var e = this.activeIntervals;
        if (!e.length) return "normal";
        if (null == t || isNaN(t)) return "inactive";
        if (1 === e.length) {
            var n = e[0];
            if (n[0] <= t && t <= n[1]) return "active";
        } else for(var i = 0, r = e.length; i < r; i++)if (e[i][0] <= t && t <= e[i][1]) return "active";
        return "inactive";
    }
});
i.merge(c.prototype, l);
o("parallel", c, function(t, e) {
    return e.type || (e.data ? "category" : "value");
}, {
    type: "value",
    dim: null,
    areaSelectStyle: {
        width: 20,
        borderWidth: 1,
        borderColor: "rgba(160,197,232)",
        color: "rgba(160,197,232)",
        opacity: .3
    },
    realtime: !0,
    z: 10
});
var u = c;
module.exports = u;
