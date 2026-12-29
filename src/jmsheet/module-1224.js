var i = require("./module-3.js"), r = require("./module-47.js"), a = require("./module-79.js"), o = require("./module-75.js"), s = require("./module-362.js"), l = require("./module-365.js"), c = a.extend({
    type: "geo",
    coordinateSystem: null,
    layoutMode: "box",
    init: function(t) {
        a.prototype.init.apply(this, arguments);
        r.defaultEmphasis(t, "label", [
            "show"
        ]);
    },
    optionUpdated: function() {
        var t = this.option, e = this;
        t.regions = l.getFilledRegions(t.regions, t.map, t.nameMap);
        this._optionModelMap = i.reduce(t.regions || [], function(t, n) {
            return n.name && t.set(n.name, new o(n, e)), t;
        }, i.createHashMap());
        this.updateSelectedMap(t.regions);
    },
    defaultOption: {
        zlevel: 0,
        z: 0,
        show: !0,
        left: "center",
        top: "center",
        aspectScale: null,
        silent: !1,
        map: "",
        boundingCoords: null,
        center: null,
        zoom: 1,
        scaleLimit: null,
        label: {
            show: !1,
            color: "#000"
        },
        itemStyle: {
            borderWidth: .5,
            borderColor: "#444",
            color: "#eee"
        },
        emphasis: {
            label: {
                show: !0,
                color: "rgb(100,0,0)"
            },
            itemStyle: {
                color: "rgba(255,215,0,0.8)"
            }
        },
        regions: []
    },
    getRegionModel: function(t) {
        return this._optionModelMap.get(t) || new o(null, this, this.ecModel);
    },
    getFormattedLabel: function(t, e) {
        e = e || "normal";
        var n = this.getRegionModel(t).get(("normal" === e ? "" : e + ".") + "label.formatter"), i = {
            name: t
        };
        return "function" == typeof n ? (i.status = e, n(i)) : "string" == typeof n ? n.replace("{a}", null != t ? t : "") : void 0;
    },
    setZoom: function(t) {
        this.option.zoom = t;
    },
    setCenter: function(t) {
        this.option.center = t;
    }
});
i.mixin(c, s);
var u = c;
module.exports = u;
