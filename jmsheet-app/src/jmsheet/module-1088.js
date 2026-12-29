var i = require("./module-3.js"), r = require("./module-202.js"), a = require("./module-80.js"), o = require("./module-62.js"), s = o.encodeHTML, l = o.addCommas, c = require("./module-362.js"), u = require("./module-174.js").retrieveRawAttr, A = require("./module-295.js"), h = require("./module-131.js").makeSeriesEncodeForNameBased, d = a.extend({
    type: "series.map",
    dependencies: [
        "geo"
    ],
    layoutMode: "box",
    needsDrawMap: !1,
    seriesGroup: [],
    getInitialData: function(t) {
        for(var e = r(this, {
            coordDimensions: [
                "value"
            ],
            encodeDefaulter: i.curry(h, this)
        }), n = e.mapDimension("value"), a = i.createHashMap(), o = [], s = [], l = 0, c = e.count(); l < c; l++){
            var d = e.getName(l);
            a.set(d, !0);
            o.push({
                name: d,
                value: e.get(n, l),
                selected: u(e, l, "selected")
            });
        }
        var f = A.load(this.getMapType(), this.option.nameMap, this.option.nameProperty);
        return i.each(f.regions, function(t) {
            var e = t.name;
            a.get(e) || (o.push({
                name: e
            }), s.push(e));
        }), this.updateSelectedMap(o), e.appendValues([], s), e;
    },
    getHostGeoModel: function() {
        var t = this.option.geoIndex;
        return null != t ? this.dependentModels.geo[t] : null;
    },
    getMapType: function() {
        return (this.getHostGeoModel() || this).option.map;
    },
    getRawValue: function(t) {
        var e = this.getData();
        return e.get(e.mapDimension("value"), t);
    },
    getRegionModel: function(t) {
        var e = this.getData();
        return e.getItemModel(e.indexOfName(t));
    },
    formatTooltip: function(t, e, n, i) {
        for(var r = this.getData(), a = l(this.getRawValue(t)), o = r.getName(t), c = this.seriesGroup, u = [], A = 0; A < c.length; A++){
            var h = c[A].originalData.indexOfName(o), d = r.mapDimension("value");
            isNaN(c[A].originalData.get(d, h)) || u.push(s(c[A].name));
        }
        var f = "html" === i ? "<br/>" : "\n";
        return u.join(", ") + f + s(o + " : " + a);
    },
    getTooltipPosition: function(t) {
        if (null != t) {
            var e = this.getData().getName(t), n = this.coordinateSystem, i = n.getRegion(e);
            return i && n.dataToPoint(i.center);
        }
    },
    setZoom: function(t) {
        this.option.zoom = t;
    },
    setCenter: function(t) {
        this.option.center = t;
    },
    defaultOption: {
        zlevel: 0,
        z: 2,
        coordinateSystem: "geo",
        map: "",
        left: "center",
        top: "center",
        aspectScale: .75,
        showLegendSymbol: !0,
        dataRangeHoverLink: !0,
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
            areaColor: "#eee"
        },
        emphasis: {
            label: {
                show: !0,
                color: "rgb(100,0,0)"
            },
            itemStyle: {
                areaColor: "rgba(255,215,0,0.8)"
            }
        },
        nameProperty: "name"
    }
});
i.mixin(d, c);
var f = d;
module.exports = f;
