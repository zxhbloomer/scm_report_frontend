var i = require("./module-3.js"), r = require("./module-1080.js"), a = require("./module-289.js"), o = require("./module-38.js"), s = require("./module-110.js"), l = s.getScaleExtent, c = s.niceScaleExtent, u = require("./module-109.js"), A = require("./module-506.js");
function h(t, e, n) {
    this._model = t;
    this.dimensions = [];
    this._indicatorAxes = i.map(t.getIndicatorModels(), function(t, e) {
        var n = "indicator_" + e, i = new r(n, "log" === t.get("axisType") ? new A : new a);
        return i.name = t.get("name"), i.model = t, t.axis = i, this.dimensions.push(n), i;
    }, this);
    this.resize(t, n);
    this.cx;
    this.cy;
    this.r;
    this.r0;
    this.startAngle;
}
h.prototype.getIndicatorAxes = function() {
    return this._indicatorAxes;
};
h.prototype.dataToPoint = function(t, e) {
    var n = this._indicatorAxes[e];
    return this.coordToPoint(n.dataToCoord(t), e);
};
h.prototype.coordToPoint = function(t, e) {
    var n = this._indicatorAxes[e].angle;
    return [
        this.cx + t * Math.cos(n),
        this.cy - t * Math.sin(n)
    ];
};
h.prototype.pointToData = function(t) {
    var e = t[0] - this.cx, n = t[1] - this.cy, i = Math.sqrt(e * e + n * n);
    e /= i;
    n /= i;
    for(var r, a = Math.atan2(-n, e), o = 1 / 0, s = -1, l = 0; l < this._indicatorAxes.length; l++){
        var c = this._indicatorAxes[l], u = Math.abs(a - c.angle);
        u < o && (r = c, s = l, o = u);
    }
    return [
        s,
        +(r && r.coordToData(i))
    ];
};
h.prototype.resize = function(t, e) {
    var n = t.get("center"), r = e.getWidth(), a = e.getHeight(), s = Math.min(r, a) / 2;
    this.cx = o.parsePercent(n[0], r);
    this.cy = o.parsePercent(n[1], a);
    this.startAngle = t.get("startAngle") * Math.PI / 180;
    var l = t.get("radius");
    "string" != typeof l && "number" != typeof l || (l = [
        0,
        l
    ]);
    this.r0 = o.parsePercent(l[0], s);
    this.r = o.parsePercent(l[1], s);
    i.each(this._indicatorAxes, function(t, e) {
        t.setExtent(this.r0, this.r);
        var n = this.startAngle + e * Math.PI * 2 / this._indicatorAxes.length;
        n = Math.atan2(Math.sin(n), Math.cos(n));
        t.angle = n;
    }, this);
};
h.prototype.update = function(t, e) {
    var n = this._indicatorAxes, r = this._model;
    i.each(n, function(t) {
        t.scale.setExtent(1 / 0, -1 / 0);
    });
    t.eachSeriesByType("radar", function(e, a) {
        if ("radar" === e.get("coordinateSystem") && t.getComponent("radar", e.get("radarIndex")) === r) {
            var o = e.getData();
            i.each(n, function(t) {
                t.scale.unionExtentFromData(o, o.mapDimension(t.dim));
            });
        }
    }, this);
    var a = r.get("splitNumber");
    function s(t) {
        var e = Math.pow(10, Math.floor(Math.log(t) / Math.LN10)), n = t / e;
        return 2 === n ? n = 5 : n *= 2, n * e;
    }
    i.each(n, function(t, e) {
        var n = l(t.scale, t.model).extent;
        c(t.scale, t.model);
        var i = t.model, r = t.scale, u = i.getMin(), A = i.getMax(), h = r.getInterval();
        if (null != u && null != A) r.setExtent(+u, +A), r.setInterval((A - u) / a);
        else if (null != u) {
            do {
                d = u + h * a;
                r.setExtent(+u, d);
                r.setInterval(h);
                h = s(h);
            }while (d < n[1] && isFinite(d) && isFinite(n[1]))
        } else if (null != A) {
            do {
                f = A - h * a;
                r.setExtent(f, +A);
                r.setInterval(h);
                h = s(h);
            }while (f > n[0] && isFinite(f) && isFinite(n[0]))
        } else {
            r.getTicks().length - 1 > a && (h = s(h));
            var d = Math.ceil(n[1] / h) * h, f = o.round(d - h * a);
            r.setExtent(f, d);
            r.setInterval(h);
        }
    });
};
h.dimensions = [];
h.create = function(t, e) {
    var n = [];
    return t.eachComponent("radar", function(i) {
        var r = new h(i, t, e);
        n.push(r);
        i.coordinateSystem = r;
    }), t.eachSeriesByType("radar", function(t) {
        "radar" === t.get("coordinateSystem") && (t.coordinateSystem = n[t.get("radarIndex") || 0]);
    }), n;
};
u.register("radar", h);
var d = h;
module.exports = d;
