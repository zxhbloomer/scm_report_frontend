var i = require("./module-23.js"), r = require("./module-3.js"), a = require("./module-513.js"), o = require("./module-75.js"), s = require("./module-201.js"), l = a.valueAxis;
function c(t, e) {
    return r.defaults({
        show: e
    }, t);
}
var u = i.extendComponentModel({
    type: "radar",
    optionUpdated: function() {
        var t = this.get("boundaryGap"), e = this.get("splitNumber"), n = this.get("scale"), i = this.get("axisLine"), a = this.get("axisTick"), l = this.get("axisType"), c = this.get("axisLabel"), u = this.get("name"), A = this.get("name.show"), h = this.get("name.formatter"), d = this.get("nameGap"), f = this.get("triggerEvent"), p = r.map(this.get("indicator") || [], function(p) {
            null != p.max && p.max > 0 && !p.min ? p.min = 0 : null != p.min && p.min < 0 && !p.max && (p.max = 0);
            var g = u;
            if (null != p.color && (g = r.defaults({
                color: p.color
            }, u)), p = r.merge(r.clone(p), {
                boundaryGap: t,
                splitNumber: e,
                scale: n,
                axisLine: i,
                axisTick: a,
                axisType: l,
                axisLabel: c,
                name: p.text,
                nameLocation: "end",
                nameGap: d,
                nameTextStyle: g,
                triggerEvent: f
            }, !1), A || (p.name = ""), "string" == typeof h) {
                var v = p.name;
                p.name = h.replace("{value}", null != v ? v : "");
            } else "function" == typeof h && (p.name = h(p.name, p));
            var m = r.extend(new o(p, null, this.ecModel), s);
            return m.mainType = "radar", m.componentIndex = this.componentIndex, m;
        }, this);
        this.getIndicatorModels = function() {
            return p;
        };
    },
    defaultOption: {
        zlevel: 0,
        z: 0,
        center: [
            "50%",
            "50%"
        ],
        radius: "75%",
        startAngle: 90,
        name: {
            show: !0
        },
        boundaryGap: [
            0,
            0
        ],
        splitNumber: 5,
        nameGap: 15,
        scale: !1,
        shape: "polygon",
        axisLine: r.merge({
            lineStyle: {
                color: "#bbb"
            }
        }, l.axisLine),
        axisLabel: c(l.axisLabel, !1),
        axisTick: c(l.axisTick, !1),
        axisType: "interval",
        splitLine: c(l.splitLine, !0),
        splitArea: c(l.splitArea, !0),
        indicator: []
    }
});
module.exports = u;
