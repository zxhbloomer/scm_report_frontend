var i = require("./module-38.js"), r = require("./module-62.js"), a = require("./module-288.js"), o = require("./module-505.js"), s = i.round, l = a.extend({
    type: "interval",
    _interval: 0,
    _intervalPrecision: 2,
    setExtent: function(t, e) {
        var n = this._extent;
        isNaN(t) || (n[0] = parseFloat(t));
        isNaN(e) || (n[1] = parseFloat(e));
    },
    unionExtent: function(t) {
        var e = this._extent;
        t[0] < e[0] && (e[0] = t[0]);
        t[1] > e[1] && (e[1] = t[1]);
        l.prototype.setExtent.call(this, e[0], e[1]);
    },
    getInterval: function() {
        return this._interval;
    },
    setInterval: function(t) {
        this._interval = t;
        this._niceExtent = this._extent.slice();
        this._intervalPrecision = o.getIntervalPrecision(t);
    },
    getTicks: function(t) {
        var e = this._interval, n = this._extent, i = this._niceExtent, r = this._intervalPrecision, a = [];
        if (!e) return a;
        n[0] < i[0] && (t ? a.push(s(i[0] - e, r)) : a.push(n[0]));
        for(var o = i[0]; o <= i[1] && (a.push(o), (o = s(o + e, r)) !== a[a.length - 1]);)if (a.length > 1e4) return [];
        var l = a.length ? a[a.length - 1] : i[1];
        return n[1] > l && (t ? a.push(s(l + e, r)) : a.push(n[1])), a;
    },
    getMinorTicks: function(t) {
        for(var e = this.getTicks(!0), n = [], r = this.getExtent(), a = 1; a < e.length; a++){
            for(var o = e[a], s = e[a - 1], l = 0, c = [], u = (o - s) / t; l < t - 1;){
                var A = i.round(s + (l + 1) * u);
                A > r[0] && A < r[1] && c.push(A);
                l++;
            }
            n.push(c);
        }
        return n;
    },
    getLabel: function(t, e) {
        if (null == t) return "";
        var n = e && e.precision;
        return null == n ? n = i.getPrecisionSafe(t) || 0 : "auto" === n && (n = this._intervalPrecision), t = s(t, n, !0), r.addCommas(t);
    },
    niceTicks: function(t, e, n) {
        t = t || 5;
        var i = this._extent, r = i[1] - i[0];
        if (isFinite(r)) {
            r < 0 && (r = -r, i.reverse());
            var a = o.intervalScaleNiceTicks(i, t, e, n);
            this._intervalPrecision = a.intervalPrecision;
            this._interval = a.interval;
            this._niceExtent = a.niceTickExtent;
        }
    },
    niceExtent: function(t) {
        var e = this._extent;
        if (e[0] === e[1]) if (0 !== e[0]) {
            var n = e[0];
            t.fixMax || (e[1] += n / 2);
            e[0] -= n / 2;
        } else e[1] = 1;
        var i = e[1] - e[0];
        isFinite(i) || (e[0] = 0, e[1] = 1);
        this.niceTicks(t.splitNumber, t.minInterval, t.maxInterval);
        var r = this._interval;
        t.fixMin || (e[0] = s(Math.floor(e[0] / r) * r));
        t.fixMax || (e[1] = s(Math.ceil(e[1] / r) * r));
    }
});
l.create = function() {
    return new l;
};
var c = l;
module.exports = c;
