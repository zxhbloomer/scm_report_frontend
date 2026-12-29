var i = require("./module-3.js"), r = require("./module-288.js"), a = require("./module-504.js"), o = r.prototype, s = r.extend({
    type: "ordinal",
    init: function(t, e) {
        t && !i.isArray(t) || (t = new a({
            categories: t
        }));
        this._ordinalMeta = t;
        this._extent = e || [
            0,
            t.categories.length - 1
        ];
    },
    parse: function(t) {
        return "string" == typeof t ? this._ordinalMeta.getOrdinal(t) : Math.round(t);
    },
    contain: function(t) {
        return t = this.parse(t), o.contain.call(this, t) && null != this._ordinalMeta.categories[t];
    },
    normalize: function(t) {
        return o.normalize.call(this, this.parse(t));
    },
    scale: function(t) {
        return Math.round(o.scale.call(this, t));
    },
    getTicks: function() {
        for(var t = [], e = this._extent, n = e[0]; n <= e[1];)t.push(n), n++;
        return t;
    },
    getLabel: function(t) {
        if (!this.isBlank()) return this._ordinalMeta.categories[t];
    },
    count: function() {
        return this._extent[1] - this._extent[0] + 1;
    },
    unionExtentFromData: function(t, e) {
        this.unionExtent(t.getApproximateExtent(e));
    },
    getOrdinalMeta: function() {
        return this._ordinalMeta;
    },
    niceTicks: i.noop,
    niceExtent: i.noop
});
s.create = function() {
    return new s;
};
var l = s;
module.exports = l;
