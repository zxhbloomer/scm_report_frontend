var i = require("./module-3.js"), r = require("./module-32.js"), a = require("./module-116.js");
function o(t, e, n, i) {
    var r = e.getData(), a = this.dataIndex, o = r.getName(a), l = e.get("selectedOffset");
    i.dispatchAction({
        type: "pieToggleSelect",
        from: t,
        name: o,
        seriesId: e.id
    });
    r.each(function(t) {
        s(r.getItemGraphicEl(t), r.getItemLayout(t), e.isSelected(r.getName(t)), l, n);
    });
}
function s(t, e, n, i, r) {
    var a = (e.startAngle + e.endAngle) / 2, o = n ? i : 0, s = [
        Math.cos(a) * o,
        Math.sin(a) * o
    ];
    r ? t.animate().when(200, {
        position: s
    }).start("bounceOut") : t.attr("position", s);
}
function l(t, e) {
    r.Group.call(this);
    var n = new r.Sector({
        z2: 2
    }), i = new r.Polyline, a = new r.Text;
    this.add(n);
    this.add(i);
    this.add(a);
    this.updateData(t, e, !0);
}
var c = l.prototype;
c.updateData = function(t, e, n) {
    var a = this.childAt(0), o = this.childAt(1), l = this.childAt(2), c = t.hostModel, u = t.getItemModel(e), A = t.getItemLayout(e), h = i.extend({}, A);
    h.label = null;
    var d = c.getShallow("animationTypeUpdate");
    n ? (a.setShape(h), "scale" === c.getShallow("animationType") ? (a.shape.r = A.r0, r.initProps(a, {
        shape: {
            r: A.r
        }
    }, c, e)) : (a.shape.endAngle = A.startAngle, r.updateProps(a, {
        shape: {
            endAngle: A.endAngle
        }
    }, c, e))) : "expansion" === d ? a.setShape(h) : r.updateProps(a, {
        shape: h
    }, c, e);
    var f = t.getItemVisual(e, "color");
    a.useStyle(i.defaults({
        lineJoin: "bevel",
        fill: f
    }, u.getModel("itemStyle").getItemStyle()));
    a.hoverStyle = u.getModel("emphasis.itemStyle").getItemStyle();
    var p = u.getShallow("cursor");
    p && a.attr("cursor", p);
    s(this, t.getItemLayout(e), c.isSelected(t.getName(e)), c.get("selectedOffset"), c.get("animation"));
    var g = !n && "transition" === d;
    this._updateLabel(t, e, g);
    this.highDownOnUpdate = c.get("silent") ? null : function(t, e) {
        var n = c.isAnimationEnabled() && u.get("hoverAnimation");
        "emphasis" === e ? (o.ignore = o.hoverIgnore, l.ignore = l.hoverIgnore, n && (a.stopAnimation(!0), a.animateTo({
            shape: {
                r: A.r + c.get("hoverOffset")
            }
        }, 300, "elasticOut"))) : (o.ignore = o.normalIgnore, l.ignore = l.normalIgnore, n && (a.stopAnimation(!0), a.animateTo({
            shape: {
                r: A.r
            }
        }, 300, "elasticOut")));
    };
    r.setHoverStyle(this);
};
c._updateLabel = function(t, e, n) {
    var i = this.childAt(1), a = this.childAt(2), o = t.hostModel, s = t.getItemModel(e), l = t.getItemLayout(e).label, c = t.getItemVisual(e, "color");
    if (!l || isNaN(l.x) || isNaN(l.y)) a.ignore = a.normalIgnore = a.hoverIgnore = i.ignore = i.normalIgnore = i.hoverIgnore = !0;
    else {
        var u = {
            points: l.linePoints || [
                [
                    l.x,
                    l.y
                ],
                [
                    l.x,
                    l.y
                ],
                [
                    l.x,
                    l.y
                ]
            ]
        }, A = {
            x: l.x,
            y: l.y
        };
        n ? (r.updateProps(i, {
            shape: u
        }, o, e), r.updateProps(a, {
            style: A
        }, o, e)) : (i.attr({
            shape: u
        }), a.attr({
            style: A
        }));
        a.attr({
            rotation: l.rotation,
            origin: [
                l.x,
                l.y
            ],
            z2: 10
        });
        var h = s.getModel("label"), d = s.getModel("emphasis.label"), f = s.getModel("labelLine"), p = s.getModel("emphasis.labelLine");
        c = t.getItemVisual(e, "color");
        r.setLabelStyle(a.style, a.hoverStyle = {}, h, d, {
            labelFetcher: t.hostModel,
            labelDataIndex: e,
            defaultText: l.text,
            autoColor: c,
            useInsideStyle: !!l.inside
        }, {
            textAlign: l.textAlign,
            textVerticalAlign: l.verticalAlign,
            opacity: t.getItemVisual(e, "opacity")
        });
        a.ignore = a.normalIgnore = !h.get("show");
        a.hoverIgnore = !d.get("show");
        i.ignore = i.normalIgnore = !f.get("show");
        i.hoverIgnore = !p.get("show");
        i.setStyle({
            stroke: c,
            opacity: t.getItemVisual(e, "opacity")
        });
        i.setStyle(f.getModel("lineStyle").getLineStyle());
        i.hoverStyle = p.getModel("lineStyle").getLineStyle();
        var g = f.get("smooth");
        g && !0 === g && (g = .4);
        i.setShape({
            smooth: g
        });
    }
};
i.inherits(l, r.Group);
var u = a.extend({
    type: "pie",
    init: function() {
        var t = new r.Group;
        this._sectorGroup = t;
    },
    render: function(t, e, n, r) {
        if (!r || r.from !== this.uid) {
            var a = t.getData(), s = this._data, c = this.group, u = e.get("animation"), A = !s, h = t.get("animationType"), d = t.get("animationTypeUpdate"), f = i.curry(o, this.uid, t, u, n), p = t.get("selectedMode");
            if (a.diff(s).add(function(t) {
                var e = new l(a, t);
                A && "scale" !== h && e.eachChild(function(t) {
                    t.stopAnimation(!0);
                });
                p && e.on("click", f);
                a.setItemGraphicEl(t, e);
                c.add(e);
            }).update(function(t, e) {
                var n = s.getItemGraphicEl(e);
                A || "transition" === d || n.eachChild(function(t) {
                    t.stopAnimation(!0);
                });
                n.updateData(a, t);
                n.off("click");
                p && n.on("click", f);
                c.add(n);
                a.setItemGraphicEl(t, n);
            }).remove(function(t) {
                var e = s.getItemGraphicEl(t);
                c.remove(e);
            }).execute(), u && a.count() > 0 && (A ? "scale" !== h : "transition" !== d)) {
                for(var g = a.getItemLayout(0), v = 1; isNaN(g.startAngle) && v < a.count(); ++v)g = a.getItemLayout(v);
                var m = Math.max(n.getWidth(), n.getHeight()) / 2, y = i.bind(c.removeClipPath, c);
                c.setClipPath(this._createClipPath(g.cx, g.cy, m, g.startAngle, g.clockwise, y, t, A));
            } else c.removeClipPath();
            this._data = a;
        }
    },
    dispose: function() {},
    _createClipPath: function(t, e, n, i, a, o, s, l) {
        var c = new r.Sector({
            shape: {
                cx: t,
                cy: e,
                r0: 0,
                r: n,
                startAngle: i,
                endAngle: i,
                clockwise: a
            }
        });
        return (l ? r.initProps : r.updateProps)(c, {
            shape: {
                endAngle: i + (a ? 1 : -1) * Math.PI * 2
            }
        }, s, o), c;
    },
    containPoint: function(t, e) {
        var n = e.getData().getItemLayout(0);
        if (n) {
            var i = t[0] - n.cx, r = t[1] - n.cy, a = Math.sqrt(i * i + r * r);
            return a <= n.r && a >= n.r0;
        }
    }
});
module.exports = u;
