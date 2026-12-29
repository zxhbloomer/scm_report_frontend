var i = require("./module-3.js"), r = require("./module-205.js"), a = require("./module-203.js"), o = require("./module-1285.js"), s = i.bind, l = r.extend({
    type: "dataZoom.inside",
    init: function(t, e) {
        this._range;
    },
    render: function(t, e, n, r) {
        l.superApply(this, "render", arguments);
        this._range = t.getPercentRange();
        i.each(this.getTargetCoordInfo(), function(e, r) {
            var a = i.map(e, function(t) {
                return o.generateCoordId(t.model);
            });
            i.each(e, function(e) {
                var l = e.model, u = {};
                i.each([
                    "pan",
                    "zoom",
                    "scrollMove"
                ], function(t) {
                    u[t] = s(c[t], this, e, r);
                }, this);
                o.register(n, {
                    coordId: o.generateCoordId(l),
                    allCoordIds: a,
                    containsPoint: function(t, e, n) {
                        return l.coordinateSystem.containPoint([
                            e,
                            n
                        ]);
                    },
                    dataZoomId: t.id,
                    dataZoomModel: t,
                    getRange: u
                });
            }, this);
        }, this);
    },
    dispose: function() {
        o.unregister(this.api, this.dataZoomModel.id);
        l.superApply(this, "dispose", arguments);
        this._range = null;
    }
}), c = {
    zoom: function(t, e, n, i) {
        var r = this._range, o = r.slice(), s = t.axisModels[0];
        if (s) {
            var l = A[e](null, [
                i.originX,
                i.originY
            ], s, n, t), c = (l.signal > 0 ? l.pixelStart + l.pixelLength - l.pixel : l.pixel - l.pixelStart) / l.pixelLength * (o[1] - o[0]) + o[0], u = Math.max(1 / i.scale, 0);
            o[0] = (o[0] - c) * u + c;
            o[1] = (o[1] - c) * u + c;
            var h = this.dataZoomModel.findRepresentativeAxisProxy().getMinMaxSpan();
            return a(0, o, [
                0,
                100
            ], 0, h.minSpan, h.maxSpan), this._range = o, r[0] !== o[0] || r[1] !== o[1] ? o : void 0;
        }
    },
    pan: u(function(t, e, n, i, r, a) {
        var o = A[i]([
            a.oldX,
            a.oldY
        ], [
            a.newX,
            a.newY
        ], e, r, n);
        return o.signal * (t[1] - t[0]) * o.pixel / o.pixelLength;
    }),
    scrollMove: u(function(t, e, n, i, r, a) {
        return A[i]([
            0,
            0
        ], [
            a.scrollDelta,
            a.scrollDelta
        ], e, r, n).signal * (t[1] - t[0]) * a.scrollDelta;
    })
};
function u(t) {
    return function(e, n, i, r) {
        var o = this._range, s = o.slice(), l = e.axisModels[0];
        if (l) {
            var c = t(s, l, e, n, i, r);
            return a(c, s, [
                0,
                100
            ], "all"), this._range = s, o[0] !== s[0] || o[1] !== s[1] ? s : void 0;
        }
    };
}
var A = {
    grid: function(t, e, n, i, r) {
        var a = n.axis, o = {}, s = r.model.coordinateSystem.getRect();
        return t = t || [
            0,
            0
        ], "x" === a.dim ? (o.pixel = e[0] - t[0], o.pixelLength = s.width, o.pixelStart = s.x, o.signal = a.inverse ? 1 : -1) : (o.pixel = e[1] - t[1], o.pixelLength = s.height, o.pixelStart = s.y, o.signal = a.inverse ? -1 : 1), o;
    },
    polar: function(t, e, n, i, r) {
        var a = n.axis, o = {}, s = r.model.coordinateSystem, l = s.getRadiusAxis().getExtent(), c = s.getAngleAxis().getExtent();
        return t = t ? s.pointToCoord(t) : [
            0,
            0
        ], e = s.pointToCoord(e), "radiusAxis" === n.mainType ? (o.pixel = e[0] - t[0], o.pixelLength = l[1] - l[0], o.pixelStart = l[0], o.signal = a.inverse ? 1 : -1) : (o.pixel = e[1] - t[1], o.pixelLength = c[1] - c[0], o.pixelStart = c[0], o.signal = a.inverse ? -1 : 1), o;
    },
    singleAxis: function(t, e, n, i, r) {
        var a = n.axis, o = r.model.coordinateSystem.getRect(), s = {};
        return t = t || [
            0,
            0
        ], "horizontal" === a.orient ? (s.pixel = e[0] - t[0], s.pixelLength = o.width, s.pixelStart = o.x, s.signal = a.inverse ? 1 : -1) : (s.pixel = e[1] - t[1], s.pixelLength = o.height, s.pixelStart = o.y, s.signal = a.inverse ? -1 : 1), s;
    }
}, h = l;
module.exports = h;
