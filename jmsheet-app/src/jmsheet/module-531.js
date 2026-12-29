var i = require("./module-202.js"), r = require("./module-3.js"), a = require("./module-238.js").getDimensionTypeByAxis, o = require("./module-131.js").makeSeriesEncodeForAxisCoordSys, s = {
    _baseAxisDim: null,
    getInitialData: function(t, e) {
        var n, s, l = e.getComponent("xAxis", this.get("xAxisIndex")), c = e.getComponent("yAxis", this.get("yAxisIndex")), u = l.get("type"), A = c.get("type");
        "category" === u ? (t.layout = "horizontal", n = l.getOrdinalMeta(), s = !0) : "category" === A ? (t.layout = "vertical", n = c.getOrdinalMeta(), s = !0) : t.layout = t.layout || "horizontal";
        var h = [
            "x",
            "y"
        ], d = "horizontal" === t.layout ? 0 : 1, f = this._baseAxisDim = h[d], p = h[1 - d], g = [
            l,
            c
        ], v = g[d].get("type"), m = g[1 - d].get("type"), y = t.data;
        if (y && s) {
            var w = [];
            r.each(y, function(t, e) {
                var n;
                t.value && r.isArray(t.value) ? (n = t.value.slice(), t.value.unshift(e)) : r.isArray(t) ? (n = t.slice(), t.unshift(e)) : n = t;
                w.push(n);
            });
            t.data = w;
        }
        var b = this.defaultValueDimensions, x = [
            {
                name: f,
                type: a(v),
                ordinalMeta: n,
                otherDims: {
                    tooltip: !1,
                    itemName: 0
                },
                dimsDef: [
                    "base"
                ]
            },
            {
                name: p,
                type: a(m),
                dimsDef: b.slice()
            }
        ];
        return i(this, {
            coordDimensions: x,
            dimensionsCount: b.length + 1,
            encodeDefaulter: r.curry(o, x, this)
        });
    },
    getBaseAxis: function() {
        var t = this._baseAxisDim;
        return this.ecModel.getComponent(t + "Axis", this.get(t + "AxisIndex")).axis;
    }
};
exports.seriesModelMixin = s;
