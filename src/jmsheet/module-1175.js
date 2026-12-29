var i = require("./module-32.js"), r = require("./module-356.js"), a = require("./module-487.js"), o = require("./module-488.js"), s = i.extendShape({
    shape: {
        polyline: !1,
        curveness: 0,
        segs: []
    },
    buildPath: function(t, e) {
        var n = e.segs, i = e.curveness;
        if (e.polyline) for(var r = 0; r < n.length;){
            var a = n[r++];
            if (a > 0) {
                t.moveTo(n[r++], n[r++]);
                for(var o = 1; o < a; o++)t.lineTo(n[r++], n[r++]);
            }
        }
        else for(r = 0; r < n.length;){
            var s = n[r++], l = n[r++], c = n[r++], u = n[r++];
            if (t.moveTo(s, l), i > 0) {
                var A = (s + c) / 2 - (l - u) * i, h = (l + u) / 2 - (c - s) * i;
                t.quadraticCurveTo(A, h, c, u);
            } else t.lineTo(c, u);
        }
    },
    findDataIndex: function(t, e) {
        var n = this.shape, i = n.segs, r = n.curveness;
        if (n.polyline) for(var s = 0, l = 0; l < i.length;){
            var c = i[l++];
            if (c > 0) for(var u = i[l++], A = i[l++], h = 1; h < c; h++){
                var d = i[l++], f = i[l++];
                if (a.containStroke(u, A, d, f)) return s;
            }
            s++;
        }
        else for(s = 0, l = 0; l < i.length;){
            u = i[l++];
            A = i[l++];
            d = i[l++];
            f = i[l++];
            if (r > 0) {
                var p = (u + d) / 2 - (A - f) * r, g = (A + f) / 2 - (d - u) * r;
                if (o.containStroke(u, A, p, g, d, f)) return s;
            } else if (a.containStroke(u, A, d, f)) return s;
            s++;
        }
        return -1;
    }
});
function l() {
    this.group = new i.Group;
}
var c = l.prototype;
c.isPersistent = function() {
    return !this._incremental;
};
c.updateData = function(t) {
    this.group.removeAll();
    var e = new s({
        rectHover: !0,
        cursor: "default"
    });
    e.setShape({
        segs: t.getLayout("linesPoints")
    });
    this._setCommon(e, t);
    this.group.add(e);
    this._incremental = null;
};
c.incrementalPrepareUpdate = function(t) {
    this.group.removeAll();
    this._clearIncremental();
    t.count() > 5e5 ? (this._incremental || (this._incremental = new r({
        silent: !0
    })), this.group.add(this._incremental)) : this._incremental = null;
};
c.incrementalUpdate = function(t, e) {
    var n = new s;
    n.setShape({
        segs: e.getLayout("linesPoints")
    });
    this._setCommon(n, e, !!this._incremental);
    this._incremental ? this._incremental.addDisplayable(n, !0) : (n.rectHover = !0, n.cursor = "default", n.__startIndex = t.start, this.group.add(n));
};
c.remove = function() {
    this._clearIncremental();
    this._incremental = null;
    this.group.removeAll();
};
c._setCommon = function(t, e, n) {
    var i = e.hostModel;
    t.setShape({
        polyline: i.get("polyline"),
        curveness: i.get("lineStyle.curveness")
    });
    t.useStyle(i.getModel("lineStyle").getLineStyle());
    t.style.strokeNoScale = !0;
    var r = e.getVisual("color");
    r && t.setStyle("stroke", r);
    t.setStyle("fill");
    n || (t.seriesIndex = i.seriesIndex, t.on("mousemove", function(e) {
        t.dataIndex = null;
        var n = t.findDataIndex(e.offsetX, e.offsetY);
        n > 0 && (t.dataIndex = n + t.__startIndex);
    }));
};
c._clearIncremental = function() {
    var t = this._incremental;
    t && t.clearDisplaybles();
};
var u = l;
module.exports = u;
