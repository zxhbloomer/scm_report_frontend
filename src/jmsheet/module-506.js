var i = require("./module-3.js"), r = require("./module-288.js"), a = require("./module-38.js"), o = require("./module-289.js"), s = r.prototype, l = o.prototype, c = a.getPrecisionSafe, u = a.round, A = Math.floor, h = Math.ceil, d = Math.pow, f = Math.log, p = r.extend({
    type: "log",
    base: 10,
    $constructor: function() {
        r.apply(this, arguments);
        this._originalScale = new o;
    },
    getTicks: function(t) {
        var e = this._originalScale, n = this._extent, r = e.getExtent();
        return i.map(l.getTicks.call(this, t), function(t) {
            var i = a.round(d(this.base, t));
            return i = t === n[0] && e.__fixMin ? g(i, r[0]) : i, i = t === n[1] && e.__fixMax ? g(i, r[1]) : i;
        }, this);
    },
    getMinorTicks: l.getMinorTicks,
    getLabel: l.getLabel,
    scale: function(t) {
        return t = s.scale.call(this, t), d(this.base, t);
    },
    setExtent: function(t, e) {
        var n = this.base;
        t = f(t) / f(n);
        e = f(e) / f(n);
        l.setExtent.call(this, t, e);
    },
    getExtent: function() {
        var t = this.base, e = s.getExtent.call(this);
        e[0] = d(t, e[0]);
        e[1] = d(t, e[1]);
        var n = this._originalScale, i = n.getExtent();
        return n.__fixMin && (e[0] = g(e[0], i[0])), n.__fixMax && (e[1] = g(e[1], i[1])), e;
    },
    unionExtent: function(t) {
        this._originalScale.unionExtent(t);
        var e = this.base;
        t[0] = f(t[0]) / f(e);
        t[1] = f(t[1]) / f(e);
        s.unionExtent.call(this, t);
    },
    unionExtentFromData: function(t, e) {
        this.unionExtent(t.getApproximateExtent(e));
    },
    niceTicks: function(t) {
        t = t || 10;
        var e = this._extent, n = e[1] - e[0];
        if (!(n === 1 / 0 || n <= 0)) {
            var i = a.quantity(n);
            for(t / n * i <= .5 && (i *= 10); !isNaN(i) && Math.abs(i) < 1 && Math.abs(i) > 0;)i *= 10;
            var r = [
                a.round(h(e[0] / i) * i),
                a.round(A(e[1] / i) * i)
            ];
            this._interval = i;
            this._niceExtent = r;
        }
    },
    niceExtent: function(t) {
        l.niceExtent.call(this, t);
        var e = this._originalScale;
        e.__fixMin = t.fixMin;
        e.__fixMax = t.fixMax;
    }
});
function g(t, e) {
    return u(t, c(e));
}
i.each([
    "contain",
    "normalize"
], function(t) {
    p.prototype[t] = function(e) {
        return e = f(e) / f(this.base), s[t].call(this, e);
    };
});
p.create = function() {
    return new p;
};
var v = p;
module.exports = v;
