var i = require("./module-3.js"), r = require("./module-105.js").createSymbol, a = require("./module-32.js"), o = require("./module-38.js").parsePercent, s = require("./module-360.js").getDefaultLabel;
function l(t, e, n) {
    a.Group.call(this);
    this.updateData(t, e, n);
}
var c = l.prototype, u = l.getSymbolSize = function(t, e) {
    var n = t.getItemVisual(e, "symbolSize");
    return n instanceof Array ? n.slice() : [
        +n,
        +n
    ];
};
function A(t) {
    return [
        t[0] / 2,
        t[1] / 2
    ];
}
function h(t, e) {
    this.parent.drift(t, e);
}
c._createSymbol = function(t, e, n, i, a) {
    this.removeAll();
    var o = e.getItemVisual(n, "color"), s = r(t, -1, -1, 2, 2, o, a);
    s.attr({
        z2: 100,
        culling: !0,
        scale: A(i)
    });
    s.drift = h;
    this._symbolType = t;
    this.add(s);
};
c.stopSymbolAnimation = function(t) {
    this.childAt(0).stopAnimation(t);
};
c.getSymbolPath = function() {
    return this.childAt(0);
};
c.getScale = function() {
    return this.childAt(0).scale;
};
c.highlight = function() {
    this.childAt(0).trigger("emphasis");
};
c.downplay = function() {
    this.childAt(0).trigger("normal");
};
c.setZ = function(t, e) {
    var n = this.childAt(0);
    n.zlevel = t;
    n.z = e;
};
c.setDraggable = function(t) {
    var e = this.childAt(0);
    e.draggable = t;
    e.cursor = t ? "move" : e.cursor;
};
c.updateData = function(t, e, n) {
    this.silent = !1;
    var i = t.getItemVisual(e, "symbol") || "circle", r = t.hostModel, o = u(t, e), s = i !== this._symbolType;
    if (s) {
        var l = t.getItemVisual(e, "symbolKeepAspect");
        this._createSymbol(i, t, e, o, l);
    } else {
        (c = this.childAt(0)).silent = !1;
        a.updateProps(c, {
            scale: A(o)
        }, r, e);
    }
    if (this._updateCommon(t, e, o, n), s) {
        var c = this.childAt(0), h = n && n.fadeIn, d = {
            scale: c.scale.slice()
        };
        h && (d.style = {
            opacity: c.style.opacity
        });
        c.scale = [
            0,
            0
        ];
        h && (c.style.opacity = 0);
        a.initProps(c, d, r, e);
    }
    this._seriesModel = r;
};
var d = [
    "itemStyle"
], f = [
    "emphasis",
    "itemStyle"
], p = [
    "label"
], g = [
    "emphasis",
    "label"
];
function v(t, e) {
    if (!this.incremental && !this.useHoverLayer) if ("emphasis" === e) {
        var n = this.__symbolOriginalScale, i = n[1] / n[0], r = {
            scale: [
                Math.max(1.1 * n[0], n[0] + 3),
                Math.max(1.1 * n[1], n[1] + 3 * i)
            ]
        };
        this.animateTo(r, 400, "elasticOut");
    } else "normal" === e && this.animateTo({
        scale: this.__symbolOriginalScale
    }, 400, "elasticOut");
}
c._updateCommon = function(t, e, n, r) {
    var l = this.childAt(0), c = t.hostModel, u = t.getItemVisual(e, "color");
    "image" !== l.type ? l.useStyle({
        strokeNoScale: !0
    }) : l.setStyle({
        opacity: 1,
        shadowBlur: null,
        shadowOffsetX: null,
        shadowOffsetY: null,
        shadowColor: null
    });
    var h = r && r.itemStyle, m = r && r.hoverItemStyle, y = r && r.symbolOffset, w = r && r.labelModel, b = r && r.hoverLabelModel, x = r && r.hoverAnimation, B = r && r.cursorStyle;
    if (!r || t.hasItemOption) {
        var C = r && r.itemModel ? r.itemModel : t.getItemModel(e);
        h = C.getModel(d).getItemStyle([
            "color"
        ]);
        m = C.getModel(f).getItemStyle();
        y = C.getShallow("symbolOffset");
        w = C.getModel(p);
        b = C.getModel(g);
        x = C.getShallow("hoverAnimation");
        B = C.getShallow("cursor");
    } else m = i.extend({}, m);
    var _ = l.style, S = t.getItemVisual(e, "symbolRotate");
    l.attr("rotation", (S || 0) * Math.PI / 180 || 0);
    y && l.attr("position", [
        o(y[0], n[0]),
        o(y[1], n[1])
    ]);
    B && l.attr("cursor", B);
    l.setColor(u, r && r.symbolInnerColor);
    l.setStyle(h);
    var k = t.getItemVisual(e, "opacity");
    null != k && (_.opacity = k);
    var I = t.getItemVisual(e, "liftZ"), L = l.__z2Origin;
    null != I ? null == L && (l.__z2Origin = l.z2, l.z2 += I) : null != L && (l.z2 = L, l.__z2Origin = null);
    var M = r && r.useNameLabel;
    a.setLabelStyle(_, m, w, b, {
        labelFetcher: c,
        labelDataIndex: e,
        defaultText: function(e, n) {
            return M ? t.getName(e) : s(t, e);
        },
        isRectText: !0,
        autoColor: u
    });
    l.__symbolOriginalScale = A(n);
    l.hoverStyle = m;
    l.highDownOnUpdate = x && c.isAnimationEnabled() ? v : null;
    a.setHoverStyle(l);
};
c.fadeOut = function(t, e) {
    var n = this.childAt(0);
    this.silent = n.silent = !0;
    (!e || !e.keepLabel) && (n.style.text = null);
    a.updateProps(n, {
        style: {
            opacity: 0
        },
        scale: [
            0,
            0
        ]
    }, this._seriesModel, this.dataIndex, t);
};
i.inherits(l, a.Group);
var m = l;
module.exports = m;
