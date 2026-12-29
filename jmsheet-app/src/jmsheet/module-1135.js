var i = require("./module-23.js"), r = require("./module-3.js"), a = require("./module-202.js"), o = require("./module-47.js").defaultEmphasis, s = require("./module-131.js").makeSeriesEncodeForNameBased, l = require("./module-243.js"), c = i.extendSeriesModel({
    type: "series.funnel",
    init: function(t) {
        c.superApply(this, "init", arguments);
        this.legendVisualProvider = new l(r.bind(this.getData, this), r.bind(this.getRawData, this));
        this._defaultLabelLine(t);
    },
    getInitialData: function(t, e) {
        return a(this, {
            coordDimensions: [
                "value"
            ],
            encodeDefaulter: r.curry(s, this)
        });
    },
    _defaultLabelLine: function(t) {
        o(t, "labelLine", [
            "show"
        ]);
        var e = t.labelLine, n = t.emphasis.labelLine;
        e.show = e.show && t.label.show;
        n.show = n.show && t.emphasis.label.show;
    },
    getDataParams: function(t) {
        var e = this.getData(), n = c.superCall(this, "getDataParams", t), i = e.mapDimension("value"), r = e.getSum(i);
        return n.percent = r ? +(e.get(i, t) / r * 100).toFixed(2) : 0, n.$vars.push("percent"), n;
    },
    defaultOption: {
        zlevel: 0,
        z: 2,
        legendHoverLink: !0,
        left: 80,
        top: 60,
        right: 80,
        bottom: 60,
        minSize: "0%",
        maxSize: "100%",
        sort: "descending",
        orient: "vertical",
        gap: 0,
        funnelAlign: "center",
        label: {
            show: !0,
            position: "outer"
        },
        labelLine: {
            show: !0,
            length: 20,
            lineStyle: {
                width: 1,
                type: "solid"
            }
        },
        itemStyle: {
            borderColor: "#fff",
            borderWidth: 1
        },
        emphasis: {
            label: {
                show: !0
            }
        }
    }
}), u = c;
module.exports = u;
