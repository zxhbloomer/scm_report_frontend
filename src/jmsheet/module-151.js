var i = require("./module-3.js"), r = i.each, a = i.map, o = require("./module-38.js"), s = o.linearMap, l = o.getPixelPrecision, c = o.round, u = require("./module-1051.js"), A = u.createAxisTicks, h = u.createAxisLabels, d = u.calculateCategoryInterval, f = [
    0,
    1
], p = function(t, e, n) {
    this.dim = t;
    this.scale = e;
    this._extent = n || [
        0,
        0
    ];
    this.inverse = !1;
    this.onBand = !1;
};
function g(t, e) {
    var n = (t[1] - t[0]) / e / 2;
    t[0] += n;
    t[1] -= n;
}
p.prototype = {
    constructor: p,
    contain: function(t) {
        var e = this._extent, n = Math.min(e[0], e[1]), i = Math.max(e[0], e[1]);
        return t >= n && t <= i;
    },
    containData: function(t) {
        return this.scale.contain(t);
    },
    getExtent: function() {
        return this._extent.slice();
    },
    getPixelPrecision: function(t) {
        return l(t || this.scale.getExtent(), this._extent);
    },
    setExtent: function(t, e) {
        var n = this._extent;
        n[0] = t;
        n[1] = e;
    },
    dataToCoord: function(t, e) {
        var n = this._extent, i = this.scale;
        return t = i.normalize(t), this.onBand && "ordinal" === i.type && g(n = n.slice(), i.count()), s(t, f, n, e);
    },
    coordToData: function(t, e) {
        var n = this._extent, i = this.scale;
        this.onBand && "ordinal" === i.type && g(n = n.slice(), i.count());
        var r = s(t, n, f, e);
        return this.scale.scale(r);
    },
    pointToData: function(t, e) {},
    getTicksCoords: function(t) {
        var e = (t = t || {}).tickModel || this.getTickModel(), n = A(this, e).ticks, i = a(n, function(t) {
            return {
                coord: this.dataToCoord(t),
                tickValue: t
            };
        }, this);
        return function(t, e, n, i) {
            var a = e.length;
            if (!t.onBand || n || !a) return;
            var o, s, l = t.getExtent();
            if (1 === a) e[0].coord = l[0], o = e[1] = {
                coord: l[0]
            };
            else {
                var u = e[a - 1].tickValue - e[0].tickValue, A = (e[a - 1].coord - e[0].coord) / u;
                r(e, function(t) {
                    t.coord -= A / 2;
                });
                s = 1 + t.scale.getExtent()[1] - e[a - 1].tickValue;
                o = {
                    coord: e[a - 1].coord + A * s
                };
                e.push(o);
            }
            var h = l[0] > l[1];
            d(e[0].coord, l[0]) && (i ? e[0].coord = l[0] : e.shift());
            i && d(l[0], e[0].coord) && e.unshift({
                coord: l[0]
            });
            d(l[1], o.coord) && (i ? o.coord = l[1] : e.pop());
            i && d(o.coord, l[1]) && e.push({
                coord: l[1]
            });
            function d(t, e) {
                return t = c(t), e = c(e), h ? t > e : t < e;
            }
        }(this, i, e.get("alignWithLabel"), t.clamp), i;
    },
    getMinorTicksCoords: function() {
        if ("ordinal" === this.scale.type) return [];
        var t = this.model.getModel("minorTick").get("splitNumber");
        t > 0 && t < 100 || (t = 5);
        var e = this.scale.getMinorTicks(t);
        return a(e, function(t) {
            return a(t, function(t) {
                return {
                    coord: this.dataToCoord(t),
                    tickValue: t
                };
            }, this);
        }, this);
    },
    getViewLabels: function() {
        return h(this).labels;
    },
    getLabelModel: function() {
        return this.model.getModel("axisLabel");
    },
    getTickModel: function() {
        return this.model.getModel("axisTick");
    },
    getBandWidth: function() {
        var t = this._extent, e = this.scale.getExtent(), n = e[1] - e[0] + (this.onBand ? 1 : 0);
        0 === n && (n = 1);
        var i = Math.abs(t[1] - t[0]);
        return Math.abs(i) / n;
    },
    isHorizontal: null,
    getRotate: null,
    calculateCategoryInterval: function() {
        return d(this);
    }
};
var v = p;
module.exports = v;
