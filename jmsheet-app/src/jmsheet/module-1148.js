var i = require("./module-32.js"), r = require("./module-116.js");
function a(t, e, n, i) {
    for(var r, a = [], o = 0; o < n.length; o++){
        var s = n[o], l = t.get(t.mapDimension(s), e);
        r = l;
        ("category" === i.getAxis(s).type ? null == r : null == r || isNaN(r)) || a.push(i.dataToPoint(l, s));
    }
    return a;
}
function o(t, e, n, r, o) {
    var s = a(t, n, r, o), l = new i.Polyline({
        shape: {
            points: s
        },
        silent: !0,
        z2: 10
    });
    return e.add(l), t.setItemGraphicEl(n, l), l;
}
function s(t) {
    var e = t.get("smooth", !0);
    return !0 === e && (e = .3), {
        lineStyle: t.getModel("lineStyle").getLineStyle(),
        smooth: null != e ? e : .3
    };
}
function l(t, e, n, i) {
    var r = i.lineStyle;
    e.hasItemOption && (r = e.getItemModel(n).getModel("lineStyle").getLineStyle());
    t.useStyle(r);
    var a = t.style;
    a.fill = null;
    a.stroke = e.getItemVisual(n, "color");
    a.opacity = e.getItemVisual(n, "opacity");
    i.smooth && (t.shape.smooth = i.smooth);
}
var c = r.extend({
    type: "parallel",
    init: function() {
        this._dataGroup = new i.Group;
        this.group.add(this._dataGroup);
        this._data;
        this._initialized;
    },
    render: function(t, e, n, r) {
        var c = this._dataGroup, u = t.getData(), A = this._data, h = t.coordinateSystem, d = h.dimensions, f = s(t);
        if (u.diff(A).add(function(t) {
            l(o(u, c, t, d, h), u, t, f);
        }).update(function(e, n) {
            var o = A.getItemGraphicEl(n), s = a(u, e, d, h);
            u.setItemGraphicEl(e, o);
            var c = r && !1 === r.animation ? null : t;
            i.updateProps(o, {
                shape: {
                    points: s
                }
            }, c, e);
            l(o, u, e, f);
        }).remove(function(t) {
            var e = A.getItemGraphicEl(t);
            c.remove(e);
        }).execute(), !this._initialized) {
            this._initialized = !0;
            var p = function(t, e, n) {
                var r = t.model, a = t.getRect(), o = new i.Rect({
                    shape: {
                        x: a.x,
                        y: a.y,
                        width: a.width,
                        height: a.height
                    }
                }), s = "horizontal" === r.get("layout") ? "width" : "height";
                return o.setShape(s, 0), i.initProps(o, {
                    shape: {
                        width: a.width,
                        height: a.height
                    }
                }, e, n), o;
            }(h, t, function() {
                setTimeout(function() {
                    c.removeClipPath();
                });
            });
            c.setClipPath(p);
        }
        this._data = u;
    },
    incrementalPrepareRender: function(t, e, n) {
        this._initialized = !0;
        this._data = null;
        this._dataGroup.removeAll();
    },
    incrementalRender: function(t, e, n) {
        for(var i = e.getData(), r = e.coordinateSystem, a = r.dimensions, c = s(e), u = t.start; u < t.end; u++){
            var A = o(i, this._dataGroup, u, a, r);
            A.incremental = !0;
            l(A, i, u, c);
        }
    },
    dispose: function() {},
    remove: function() {
        this._dataGroup && this._dataGroup.removeAll();
        this._data = null;
    }
});
module.exports = c;
