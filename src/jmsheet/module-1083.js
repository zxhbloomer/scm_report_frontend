var i = require("./module-80.js"), r = require("./module-202.js"), a = require("./module-3.js"), o = require("./module-62.js").encodeHTML, s = require("./module-243.js"), l = i.extend({
    type: "series.radar",
    dependencies: [
        "radar"
    ],
    init: function(t) {
        l.superApply(this, "init", arguments);
        this.legendVisualProvider = new s(a.bind(this.getData, this), a.bind(this.getRawData, this));
    },
    getInitialData: function(t, e) {
        return r(this, {
            generateCoord: "indicator_",
            generateCoordCount: 1 / 0
        });
    },
    formatTooltip: function(t, e, n, i) {
        var r = this.getData(), s = this.coordinateSystem.getIndicatorAxes(), l = this.getData().getName(t), c = "html" === i ? "<br/>" : "\n";
        return o("" === l ? this.name : l) + c + a.map(s, function(e, n) {
            var i = r.get(r.mapDimension(e.dim), t);
            return o(e.name + " : " + i);
        }).join(c);
    },
    getTooltipPosition: function(t) {
        if (null != t) {
            for(var e = this.getData(), n = this.coordinateSystem, i = e.getValues(a.map(n.dimensions, function(t) {
                return e.mapDimension(t);
            }), t, !0), r = 0, o = i.length; r < o; r++)if (!isNaN(i[r])) {
                var s = n.getIndicatorAxes();
                return n.coordToPoint(s[r].dataToCoord(i[r]), r);
            }
        }
    },
    defaultOption: {
        zlevel: 0,
        z: 2,
        coordinateSystem: "radar",
        legendHoverLink: !0,
        radarIndex: 0,
        lineStyle: {
            width: 2,
            type: "solid"
        },
        label: {
            position: "top"
        },
        symbol: "emptyCircle",
        symbolSize: 4
    }
}), c = l;
module.exports = c;
