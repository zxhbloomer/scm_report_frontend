var i = require("./module-3.js"), r = require("./module-105.js").createSymbol, a = require("./module-32.js").Group, o = require("./module-38.js").parsePercent, s = require("./module-291.js");
function l(t, e) {
    var n = e.rippleEffectColor || e.color;
    t.eachChild(function(t) {
        t.attr({
            z: e.z,
            zlevel: e.zlevel,
            style: {
                stroke: "stroke" === e.brushType ? n : null,
                fill: "fill" === e.brushType ? n : null
            }
        });
    });
}
function c(t, e) {
    a.call(this);
    var n = new s(t, e), i = new a;
    this.add(n);
    this.add(i);
    i.beforeUpdate = function() {
        this.attr(n.getScale());
    };
    this.updateData(t, e);
}
var u = c.prototype;
u.stopEffectAnimation = function() {
    this.childAt(1).removeAll();
};
u.startEffectAnimation = function(t) {
    for(var e = t.symbolType, n = t.color, i = this.childAt(1), a = 0; a < 3; a++){
        var o = r(e, -1, -1, 2, 2, n);
        o.attr({
            style: {
                strokeNoScale: !0
            },
            z2: 99,
            silent: !0,
            scale: [
                .5,
                .5
            ]
        });
        var s = -a / 3 * t.period + t.effectOffset;
        o.animate("", !0).when(t.period, {
            scale: [
                t.rippleScale / 2,
                t.rippleScale / 2
            ]
        }).delay(s).start();
        o.animateStyle(!0).when(t.period, {
            opacity: 0
        }).delay(s).start();
        i.add(o);
    }
    l(i, t);
};
u.updateEffectAnimation = function(t) {
    for(var e = this._effectCfg, n = this.childAt(1), i = [
        "symbolType",
        "period",
        "rippleScale"
    ], r = 0; r < i.length; r++){
        var a = i[r];
        if (e[a] !== t[a]) return this.stopEffectAnimation(), void this.startEffectAnimation(t);
    }
    l(n, t);
};
u.highlight = function() {
    this.trigger("emphasis");
};
u.downplay = function() {
    this.trigger("normal");
};
u.updateData = function(t, e) {
    var n = t.hostModel;
    this.childAt(0).updateData(t, e);
    var r = this.childAt(1), a = t.getItemModel(e), s = t.getItemVisual(e, "symbol"), l = function(t) {
        return i.isArray(t) || (t = [
            +t,
            +t
        ]), t;
    }(t.getItemVisual(e, "symbolSize")), c = t.getItemVisual(e, "color");
    r.attr("scale", l);
    r.traverse(function(t) {
        t.attr({
            fill: c
        });
    });
    var u = a.getShallow("symbolOffset");
    if (u) {
        var A = r.position;
        A[0] = o(u[0], l[0]);
        A[1] = o(u[1], l[1]);
    }
    var h = t.getItemVisual(e, "symbolRotate");
    r.rotation = (h || 0) * Math.PI / 180 || 0;
    var d = {};
    if (d.showEffectOn = n.get("showEffectOn"), d.rippleScale = a.get("rippleEffect.scale"), d.brushType = a.get("rippleEffect.brushType"), d.period = 1e3 * a.get("rippleEffect.period"), d.effectOffset = e / t.count(), d.z = a.getShallow("z") || 0, d.zlevel = a.getShallow("zlevel") || 0, d.symbolType = s, d.color = c, d.rippleEffectColor = a.get("rippleEffect.color"), this.off("mouseover").off("mouseout").off("emphasis").off("normal"), "render" === d.showEffectOn) this._effectCfg ? this.updateEffectAnimation(d) : this.startEffectAnimation(d), this._effectCfg = d;
    else {
        this._effectCfg = null;
        this.stopEffectAnimation();
        var f = this.childAt(0), p = function() {
            f.highlight();
            "render" !== d.showEffectOn && this.startEffectAnimation(d);
        }, g = function() {
            f.downplay();
            "render" !== d.showEffectOn && this.stopEffectAnimation();
        };
        this.on("mouseover", p, this).on("mouseout", g, this).on("emphasis", p, this).on("normal", g, this);
    }
    this._effectCfg = d;
};
u.fadeOut = function(t) {
    this.off("mouseover").off("mouseout").off("emphasis").off("normal");
    t && t();
};
i.inherits(c, a);
var A = c;
module.exports = A;
