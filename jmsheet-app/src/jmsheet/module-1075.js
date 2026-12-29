var i = require("./module-23.js"), r = require("./module-239.js"), a = require("./module-1076.js"), o = require("./module-241.js");
i.extendChartView({
    type: "scatter",
    render: function(t, e, n) {
        var i = t.getData();
        this._updateSymbolDraw(i, t).updateData(i, {
            clipShape: this._getClipShape(t)
        });
        this._finished = !0;
    },
    incrementalPrepareRender: function(t, e, n) {
        var i = t.getData();
        this._updateSymbolDraw(i, t).incrementalPrepareUpdate(i);
        this._finished = !1;
    },
    incrementalRender: function(t, e, n) {
        this._symbolDraw.incrementalUpdate(t, e.getData(), {
            clipShape: this._getClipShape(e)
        });
        this._finished = t.end === e.getData().count();
    },
    updateTransform: function(t, e, n) {
        var i = t.getData();
        if (this.group.dirty(), !this._finished || i.count() > 1e4 || !this._symbolDraw.isPersistent()) return {
            update: !0
        };
        var r = o().reset(t);
        r.progress && r.progress({
            start: 0,
            end: i.count()
        }, i);
        this._symbolDraw.updateLayout(i);
    },
    _getClipShape: function(t) {
        var e = t.coordinateSystem, n = e && e.getArea && e.getArea();
        return t.get("clip", !0) ? n : null;
    },
    _updateSymbolDraw: function(t, e) {
        var n = this._symbolDraw, i = e.pipelineContext.large;
        return n && i === this._isLargeDraw || (n && n.remove(), n = this._symbolDraw = i ? new a : new r, this._isLargeDraw = i, this.group.removeAll()), this.group.add(n.group), n;
    },
    remove: function(t, e) {
        this._symbolDraw && this._symbolDraw.remove(!0);
        this._symbolDraw = null;
    },
    dispose: function() {}
});
