var i = require("./module-23.js"), r = require("./module-3.js"), a = require("./module-152.js"), o = require("./module-371.js"), s = require("./module-530.js"), l = require("./module-32.js"), c = [
    "axisLine",
    "axisTickLabel",
    "axisName"
], u = i.extendComponentView({
    type: "parallelAxis",
    init: function(t, e) {
        u.superApply(this, "init", arguments);
        (this._brushController = new o(e.getZr())).on("brush", r.bind(this._onBrush, this));
    },
    render: function(t, e, n, i) {
        if (!function(t, e, n) {
            return n && "axisAreaSelect" === n.type && e.findComponents({
                mainType: "parallelAxis",
                query: n
            })[0] === t;
        }(t, e, i)) {
            this.axisModel = t;
            this.api = n;
            this.group.removeAll();
            var o = this._axisGroup;
            if (this._axisGroup = new l.Group, this.group.add(this._axisGroup), t.get("show")) {
                var s = function(t, e) {
                    return e.getComponent("parallel", t.get("parallelIndex"));
                }(t, e), u = s.coordinateSystem, A = t.getAreaSelectStyle(), h = A.width, d = t.axis.dim, f = u.getAxisLayout(d), p = r.extend({
                    strokeContainThreshold: h
                }, f), g = new a(t, p);
                r.each(c, g.add, g);
                this._axisGroup.add(g.getGroup());
                this._refreshBrushController(p, A, t, s, h, n);
                var v = i && !1 === i.animation ? null : t;
                l.groupTransition(o, this._axisGroup, v);
            }
        }
    },
    _refreshBrushController: function(t, e, n, i, a, o) {
        var c = n.axis.getExtent(), u = c[1] - c[0], A = Math.min(30, .1 * Math.abs(u)), h = l.BoundingRect.create({
            x: c[0],
            y: -a / 2,
            width: u,
            height: a
        });
        h.x -= A;
        h.width += 2 * A;
        this._brushController.mount({
            enableGlobalPan: !0,
            rotation: t.rotation,
            position: t.position
        }).setPanels([
            {
                panelId: "pl",
                clipPath: s.makeRectPanelClipPath(h),
                isTargetByCursor: s.makeRectIsTargetByCursor(h, o, i),
                getLinearBrushOtherExtent: s.makeLinearBrushOtherExtent(h, 0)
            }
        ]).enableBrush({
            brushType: "lineX",
            brushStyle: e,
            removeOnClick: !0
        }).updateCovers(function(t) {
            var e = t.axis;
            return r.map(t.activeIntervals, function(t) {
                return {
                    brushType: "lineX",
                    panelId: "pl",
                    range: [
                        e.dataToCoord(t[0], !0),
                        e.dataToCoord(t[1], !0)
                    ]
                };
            });
        }(n));
    },
    _onBrush: function(t, e) {
        var n = this.axisModel, i = n.axis, a = r.map(t, function(t) {
            return [
                i.coordToData(t.range[0], !0),
                i.coordToData(t.range[1], !0)
            ];
        });
        (!n.option.realtime === e.isEnd || e.removeOnClick) && this.api.dispatchAction({
            type: "axisAreaSelect",
            parallelAxisId: n.id,
            intervals: a
        });
    },
    dispose: function() {
        this._brushController.dispose();
    }
});
var A = u;
module.exports = A;
