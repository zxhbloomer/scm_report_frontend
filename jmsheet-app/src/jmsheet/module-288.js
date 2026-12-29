var i = require("./module-130.js");
function r(t) {
    this._setting = t || {};
    this._extent = [
        1 / 0,
        -1 / 0
    ];
    this._interval = 0;
    this.init && this.init.apply(this, arguments);
}
r.prototype.parse = function(t) {
    return t;
};
r.prototype.getSetting = function(t) {
    return this._setting[t];
};
r.prototype.contain = function(t) {
    var e = this._extent;
    return t >= e[0] && t <= e[1];
};
r.prototype.normalize = function(t) {
    var e = this._extent;
    return e[1] === e[0] ? .5 : (t - e[0]) / (e[1] - e[0]);
};
r.prototype.scale = function(t) {
    var e = this._extent;
    return t * (e[1] - e[0]) + e[0];
};
r.prototype.unionExtent = function(t) {
    var e = this._extent;
    t[0] < e[0] && (e[0] = t[0]);
    t[1] > e[1] && (e[1] = t[1]);
};
r.prototype.unionExtentFromData = function(t, e) {
    this.unionExtent(t.getApproximateExtent(e));
};
r.prototype.getExtent = function() {
    return this._extent.slice();
};
r.prototype.setExtent = function(t, e) {
    var n = this._extent;
    isNaN(t) || (n[0] = t);
    isNaN(e) || (n[1] = e);
};
r.prototype.isBlank = function() {
    return this._isBlank;
};
r.prototype.setBlank = function(t) {
    this._isBlank = t;
};
r.prototype.getLabel = null;
i.enableClassExtend(r);
i.enableClassManagement(r, {
    registerWhenExtend: !0
});
var a = r;
module.exports = a;
