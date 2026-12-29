var i = require("./module-32.js"), r = require("./module-105.js").createSymbol, a = require("./module-356.js"), o = i.extendShape({
    shape: {
        points: null
    },
    symbolProxy: null,
    softClipShape: null,
    buildPath: function(t, e) {
        var n = e.points, i = e.size, r = this.symbolProxy, a = r.shape;
        if (!((t.getContext ? t.getContext() : t) && i[0] < 4)) for(var o = 0; o < n.length;){
            var s = n[o++], l = n[o++];
            isNaN(s) || isNaN(l) || this.softClipShape && !this.softClipShape.contain(s, l) || (a.x = s - i[0] / 2, a.y = l - i[1] / 2, a.width = i[0], a.height = i[1], r.buildPath(t, a, !0));
        }
    },
    afterBrush: function(t) {
        var e = this.shape, n = e.points, i = e.size;
        if (i[0] < 4) {
            this.setTransform(t);
            for(var r = 0; r < n.length;){
                var a = n[r++], o = n[r++];
                isNaN(a) || isNaN(o) || this.softClipShape && !this.softClipShape.contain(a, o) || t.fillRect(a - i[0] / 2, o - i[1] / 2, i[0], i[1]);
            }
            this.restoreTransform(t);
        }
    },
    findDataIndex: function(t, e) {
        for(var n = this.shape, i = n.points, r = n.size, a = Math.max(r[0], 4), o = Math.max(r[1], 4), s = i.length / 2 - 1; s >= 0; s--){
            var l = 2 * s, c = i[l] - a / 2, u = i[l + 1] - o / 2;
            if (t >= c && e >= u && t <= c + a && e <= u + o) return s;
        }
        return -1;
    }
});
function s() {
    this.group = new i.Group;
}
var l = s.prototype;
l.isPersistent = function() {
    return !this._incremental;
};
l.updateData = function(t, e) {
    this.group.removeAll();
    var n = new o({
        rectHover: !0,
        cursor: "default"
    });
    n.setShape({
        points: t.getLayout("symbolPoints")
    });
    this._setCommon(n, t, !1, e);
    this.group.add(n);
    this._incremental = null;
};
l.updateLayout = function(t) {
    if (!this._incremental) {
        var e = t.getLayout("symbolPoints");
        this.group.eachChild(function(t) {
            if (null != t.startIndex) {
                var n = 2 * (t.endIndex - t.startIndex), i = 4 * t.startIndex * 2;
                e = new Float32Array(e.buffer, i, n);
            }
            t.setShape("points", e);
        });
    }
};
l.incrementalPrepareUpdate = function(t) {
    this.group.removeAll();
    this._clearIncremental();
    t.count() > 2e6 ? (this._incremental || (this._incremental = new a({
        silent: !0
    })), this.group.add(this._incremental)) : this._incremental = null;
};
l.incrementalUpdate = function(t, e, n) {
    var i;
    this._incremental ? (i = new o, this._incremental.addDisplayable(i, !0)) : ((i = new o({
        rectHover: !0,
        cursor: "default",
        startIndex: t.start,
        endIndex: t.end
    })).incremental = !0, this.group.add(i));
    i.setShape({
        points: e.getLayout("symbolPoints")
    });
    this._setCommon(i, e, !!this._incremental, n);
};
l._setCommon = function(t, e, n, i) {
    var a = e.hostModel;
    i = i || {};
    var o = e.getVisual("symbolSize");
    t.setShape("size", o instanceof Array ? o : [
        o,
        o
    ]);
    t.softClipShape = i.clipShape || null;
    t.symbolProxy = r(e.getVisual("symbol"), 0, 0, 0, 0);
    t.setColor = t.symbolProxy.setColor;
    var s = t.shape.size[0] < 4;
    t.useStyle(a.getModel("itemStyle").getItemStyle(s ? [
        "color",
        "shadowBlur",
        "shadowColor"
    ] : [
        "color"
    ]));
    var l = e.getVisual("color");
    l && t.setColor(l);
    n || (t.seriesIndex = a.seriesIndex, t.on("mousemove", function(e) {
        t.dataIndex = null;
        var n = t.findDataIndex(e.offsetX, e.offsetY);
        n >= 0 && (t.dataIndex = n + (t.startIndex || 0));
    }));
};
l.remove = function() {
    this._clearIncremental();
    this._incremental = null;
    this.group.removeAll();
};
l._clearIncremental = function() {
    var t = this._incremental;
    t && t.clearDisplaybles();
};
var c = s;
module.exports = c;
