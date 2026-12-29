var i = require("./module-174.js").retrieveRawValue, r = require("./module-62.js"), a = r.getTooltipMarker, o = r.formatTpl, s = require("./module-47.js").getTooltipRenderMode, l = /\{@(.+?)\}/g, c = {
    getDataParams: function(t, e) {
        var n = this.getData(e), i = this.getRawValue(t, e), r = n.getRawIndex(t), o = n.getName(t), l = n.getRawDataItem(t), c = n.getItemVisual(t, "color"), u = n.getItemVisual(t, "borderColor"), A = this.ecModel.getComponent("tooltip"), h = A && A.get("renderMode"), d = s(h), f = this.mainType, p = "series" === f, g = n.userOutput;
        return {
            componentType: f,
            componentSubType: this.subType,
            componentIndex: this.componentIndex,
            seriesType: p ? this.subType : null,
            seriesIndex: this.seriesIndex,
            seriesId: p ? this.id : null,
            seriesName: p ? this.name : null,
            name: o,
            dataIndex: r,
            data: l,
            dataType: e,
            value: i,
            color: c,
            borderColor: u,
            dimensionNames: g ? g.dimensionNames : null,
            encode: g ? g.encode : null,
            marker: a({
                color: c,
                renderMode: d
            }),
            $vars: [
                "seriesName",
                "name",
                "value"
            ]
        };
    },
    getFormattedLabel: function(t, e, n, r, a) {
        e = e || "normal";
        var s = this.getData(n), c = s.getItemModel(t), u = this.getDataParams(t, n);
        null != r && u.value instanceof Array && (u.value = u.value[r]);
        var A = c.get("normal" === e ? [
            a || "label",
            "formatter"
        ] : [
            e,
            a || "label",
            "formatter"
        ]);
        return "function" == typeof A ? (u.status = e, u.dimensionIndex = r, A(u)) : "string" == typeof A ? o(A, u).replace(l, function(e, n) {
            var r = n.length;
            return "[" === n.charAt(0) && "]" === n.charAt(r - 1) && (n = +n.slice(1, r - 1)), i(s, t, n);
        }) : void 0;
    },
    getRawValue: function(t, e) {
        return i(this.getData(e), t);
    },
    formatTooltip: function() {}
};
module.exports = c;
