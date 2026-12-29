var i = require("./module-3.js"), r = require("./module-66.js"), a = require("./module-366.js"), o = require("./module-295.js");
function s(t, e, n, i) {
    a.call(this, t);
    this.map = e;
    var r = o.load(e, n);
    this._nameCoordMap = r.nameCoordMap;
    this._regionsMap = r.regionsMap;
    this._invertLongitute = null == i || i;
    this.regions = r.regions;
    this._rect = r.boundingRect;
}
function l(t, e, n, i) {
    var r = n.geoModel, a = n.seriesModel, o = r ? r.coordinateSystem : a ? a.coordinateSystem || (a.getReferringComponents("geo")[0] || {}).coordinateSystem : null;
    return o === this ? o[t](i) : null;
}
s.prototype = {
    constructor: s,
    type: "geo",
    dimensions: [
        "lng",
        "lat"
    ],
    containCoord: function(t) {
        for(var e = this.regions, n = 0; n < e.length; n++)if (e[n].contain(t)) return !0;
        return !1;
    },
    transformTo: function(t, e, n, i) {
        var a = this.getBoundingRect(), o = this._invertLongitute;
        a = a.clone();
        o && (a.y = -a.y - a.height);
        var s = this._rawTransformable;
        if (s.transform = a.calculateTransform(new r(t, e, n, i)), s.decomposeTransform(), o) {
            var l = s.scale;
            l[1] = -l[1];
        }
        s.updateTransform();
        this._updateTransform();
    },
    getRegion: function(t) {
        return this._regionsMap.get(t);
    },
    getRegionByCoord: function(t) {
        for(var e = this.regions, n = 0; n < e.length; n++)if (e[n].contain(t)) return e[n];
    },
    addGeoCoord: function(t, e) {
        this._nameCoordMap.set(t, e);
    },
    getGeoCoord: function(t) {
        return this._nameCoordMap.get(t);
    },
    getBoundingRect: function() {
        return this._rect;
    },
    dataToPoint: function(t, e, n) {
        if ("string" == typeof t && (t = this.getGeoCoord(t)), t) return a.prototype.dataToPoint.call(this, t, e, n);
    },
    convertToPixel: i.curry(l, "dataToPoint"),
    convertFromPixel: i.curry(l, "pointToData")
};
i.mixin(s, a);
var c = s;
module.exports = c;
