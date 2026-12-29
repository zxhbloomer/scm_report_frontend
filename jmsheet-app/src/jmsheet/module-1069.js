var i = require("./module-23.js"), r = require("./module-202.js"), a = require("./module-3.js"), o = require("./module-47.js"), s = require("./module-38.js").getPercentWithPrecision, l = require("./module-362.js"), c = require("./module-174.js").retrieveRawAttr, u = require("./module-131.js").makeSeriesEncodeForNameBased, A = require("./module-243.js"), h = i.extendSeriesModel({
    type: "series.pie",
    init: function(t) {
        h.superApply(this, "init", arguments);
        this.legendVisualProvider = new A(a.bind(this.getData, this), a.bind(this.getRawData, this));
        this.updateSelectedMap(this._createSelectableList());
        this._defaultLabelLine(t);
    },
    mergeOption: function(t) {
        h.superCall(this, "mergeOption", t);
        this.updateSelectedMap(this._createSelectableList());
    },
    getInitialData: function(t, e) {
        return r(this, {
            coordDimensions: [
                "value"
            ],
            encodeDefaulter: a.curry(u, this)
        });
    },
    _createSelectableList: function() {
        for(var t = this.getRawData(), e = t.mapDimension("value"), n = [], i = 0, r = t.count(); i < r; i++)n.push({
            name: t.getName(i),
            value: t.get(e, i),
            selected: c(t, i, "selected")
        });
        return n;
    },
    getDataParams: function(t) {
        var e = this.getData(), n = h.superCall(this, "getDataParams", t), i = [];
        return e.each(e.mapDimension("value"), function(t) {
            i.push(t);
        }), n.percent = s(i, t, e.hostModel.get("percentPrecision")), n.$vars.push("percent"), n;
    },
    _defaultLabelLine: function(t) {
        o.defaultEmphasis(t, "labelLine", [
            "show"
        ]);
        var e = t.labelLine, n = t.emphasis.labelLine;
        e.show = e.show && t.label.show;
        n.show = n.show && t.emphasis.label.show;
    },
    defaultOption: {
        zlevel: 0,
        z: 2,
        legendHoverLink: !0,
        hoverAnimation: !0,
        center: [
            "50%",
            "50%"
        ],
        radius: [
            0,
            "75%"
        ],
        clockwise: !0,
        startAngle: 90,
        minAngle: 0,
        minShowLabelAngle: 0,
        selectedOffset: 10,
        hoverOffset: 10,
        avoidLabelOverlap: !0,
        percentPrecision: 2,
        stillShowZeroSum: !0,
        left: 0,
        top: 0,
        right: 0,
        bottom: 0,
        width: null,
        height: null,
        label: {
            rotate: !1,
            show: !0,
            position: "outer",
            alignTo: "none",
            margin: "25%",
            bleedMargin: 10,
            distanceToLabelLine: 5
        },
        labelLine: {
            show: !0,
            length: 15,
            length2: 15,
            smooth: !1,
            lineStyle: {
                width: 1,
                type: "solid"
            }
        },
        itemStyle: {
            borderWidth: 1
        },
        animationType: "expansion",
        animationTypeUpdate: "transition",
        animationEasing: "cubicOut"
    }
});
a.mixin(h, l);
var d = h;
module.exports = d;
