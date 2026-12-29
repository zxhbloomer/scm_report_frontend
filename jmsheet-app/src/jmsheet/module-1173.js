require("./module-51.js").__DEV__;
var i = require("./module-23.js"), r = require("./module-368.js"), a = require("./module-532.js"), o = require("./module-369.js"), s = require("./module-533.js"), l = require("./module-1174.js"), c = require("./module-1175.js"), u = require("./module-534.js"), A = require("./module-240.js").createClipPath, h = i.extendChartView({
    type: "lines",
    init: function() {},
    render: function(t, e, n) {
        var i = t.getData(), r = this._updateLineDraw(i, t), a = t.get("zlevel"), o = t.get("effect.trailLength"), s = n.getZr(), l = "svg" === s.painter.getType();
        l || s.painter.getLayer(a).clear(!0);
        null == this._lastZlevel || l || s.configLayer(this._lastZlevel, {
            motionBlur: !1
        });
        this._showEffect(t) && o && (l || s.configLayer(a, {
            motionBlur: !0,
            lastFrameAlpha: Math.max(Math.min(o / 10 + .9, 1), 0)
        }));
        r.updateData(i);
        var c = t.get("clip", !0) && A(t.coordinateSystem, !1, t);
        c ? this.group.setClipPath(c) : this.group.removeClipPath();
        this._lastZlevel = a;
        this._finished = !0;
    },
    incrementalPrepareRender: function(t, e, n) {
        var i = t.getData();
        this._updateLineDraw(i, t).incrementalPrepareUpdate(i);
        this._clearLayer(n);
        this._finished = !1;
    },
    incrementalRender: function(t, e, n) {
        this._lineDraw.incrementalUpdate(t, e.getData());
        this._finished = t.end === e.getData().count();
    },
    updateTransform: function(t, e, n) {
        var i = t.getData(), r = t.pipelineContext;
        if (!this._finished || r.large || r.progressiveRender) return {
            update: !0
        };
        var a = u.reset(t);
        a.progress && a.progress({
            start: 0,
            end: i.count()
        }, i);
        this._lineDraw.updateLayout();
        this._clearLayer(n);
    },
    _updateLineDraw: function(t, e) {
        var n = this._lineDraw, i = this._showEffect(e), u = !!e.get("polyline"), A = e.pipelineContext.large;
        return n && i === this._hasEffet && u === this._isPolyline && A === this._isLargeDraw || (n && n.remove(), n = this._lineDraw = A ? new c : new r(u ? i ? l : s : i ? a : o), this._hasEffet = i, this._isPolyline = u, this._isLargeDraw = A, this.group.removeAll()), this.group.add(n.group), n;
    },
    _showEffect: function(t) {
        return !!t.get("effect.show");
    },
    _clearLayer: function(t) {
        var e = t.getZr();
        "svg" === e.painter.getType() || null == this._lastZlevel || e.painter.getLayer(this._lastZlevel).clear(!0);
    },
    remove: function(t, e) {
        this._lineDraw && this._lineDraw.remove();
        this._lineDraw = null;
        this._clearLayer(e);
    },
    dispose: function() {}
});
module.exports = h;
