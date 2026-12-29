import * as i from "./zrender-util.js";
function r(t) {
    return this._axes[t];
}
var a = function(t) {
    this._axes = {};
    this._dimList = [];
    this.name = t || "";
};
a.prototype = {
    constructor: a,
    type: "cartesian",
    getAxis: function(t) {
        return this._axes[t];
    },
    getAxes: function() {
        return i.map(this._dimList, r, this);
    },
    getAxesByScale: function(t) {
        return t = t.toLowerCase(), i.filter(this.getAxes(), function(e) {
            return e.scale.type === t;
        });
    },
    addAxis: function(t) {
        var e = t.dim;
        this._axes[e] = t;
        this._dimList.push(e);
    },
    dataToCoord: function(t) {
        return this._dataCoordConvert(t, "dataToCoord");
    },
    coordToData: function(t) {
        return this._dataCoordConvert(t, "coordToData");
    },
    _dataCoordConvert: function(t, e) {
        for(var n = this._dimList, i = t instanceof Array ? [] : {}, r = 0; r < n.length; r++){
            var a = n[r], o = this._axes[a];
            i[a] = o[e](t[a]);
        }
        return i;
    }
};
var o = a;
export default o;
