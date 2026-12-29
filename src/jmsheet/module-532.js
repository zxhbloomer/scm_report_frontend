var i = require("./module-32.js"), r = require("./module-369.js"), a = require("./module-3.js"), o = require("./module-105.js").createSymbol, s = require("./module-65.js"), l = require("./module-148.js");
function c(t, e, n) {
    i.Group.call(this);
    this.add(this.createLine(t, e, n));
    this._updateEffectSymbol(t, e);
}
var u = c.prototype;
u.createLine = function(t, e, n) {
    return new r(t, e, n);
};
u._updateEffectSymbol = function(t, e) {
    var n = t.getItemModel(e).getModel("effect"), i = n.get("symbolSize"), r = n.get("symbol");
    a.isArray(i) || (i = [
        i,
        i
    ]);
    var s = n.get("color") || t.getItemVisual(e, "color"), l = this.childAt(1);
    this._symbolType !== r && (this.remove(l), (l = o(r, -.5, -.5, 1, 1, s)).z2 = 100, l.culling = !0, this.add(l));
    l && (l.setStyle("shadowColor", s), l.setStyle(n.getItemStyle([
        "color"
    ])), l.attr("scale", i), l.setColor(s), l.attr("scale", i), this._symbolType = r, this._symbolScale = i, this._updateEffectAnimation(t, n, e));
};
u._updateEffectAnimation = function(t, e, n) {
    var i = this.childAt(1);
    if (i) {
        var r = this, o = t.getItemLayout(n), s = 1e3 * e.get("period"), l = e.get("loop"), c = e.get("constantSpeed"), u = a.retrieve(e.get("delay"), function(e) {
            return e / t.count() * s / 3;
        }), A = "function" == typeof u;
        if (i.ignore = !0, this.updateAnimationPoints(i, o), c > 0 && (s = this.getLineLength(i) / c * 1e3), s !== this._period || l !== this._loop) {
            i.stopAnimation();
            var h = u;
            A && (h = u(n));
            i.__t > 0 && (h = -s * i.__t);
            i.__t = 0;
            var d = i.animate("", l).when(s, {
                __t: 1
            }).delay(h).during(function() {
                r.updateSymbolPosition(i);
            });
            l || d.done(function() {
                r.remove(i);
            });
            d.start();
        }
        this._period = s;
        this._loop = l;
    }
};
u.getLineLength = function(t) {
    return s.dist(t.__p1, t.__cp1) + s.dist(t.__cp1, t.__p2);
};
u.updateAnimationPoints = function(t, e) {
    t.__p1 = e[0];
    t.__p2 = e[1];
    t.__cp1 = e[2] || [
        (e[0][0] + e[1][0]) / 2,
        (e[0][1] + e[1][1]) / 2
    ];
};
u.updateData = function(t, e, n) {
    this.childAt(0).updateData(t, e, n);
    this._updateEffectSymbol(t, e);
};
u.updateSymbolPosition = function(t) {
    var e = t.__p1, n = t.__p2, i = t.__cp1, r = t.__t, a = t.position, o = [
        a[0],
        a[1]
    ], c = l.quadraticAt, u = l.quadraticDerivativeAt;
    a[0] = c(e[0], i[0], n[0], r);
    a[1] = c(e[1], i[1], n[1], r);
    var A = u(e[0], i[0], n[0], r), h = u(e[1], i[1], n[1], r);
    if (t.rotation = -Math.atan2(h, A) - Math.PI / 2, "line" === this._symbolType || "rect" === this._symbolType || "roundRect" === this._symbolType) if (void 0 !== t.__lastT && t.__lastT < t.__t) {
        var d = 1.05 * s.dist(o, a);
        t.attr("scale", [
            t.scale[0],
            d
        ]);
        1 === r && (a[0] = o[0] + (a[0] - o[0]) / 2, a[1] = o[1] + (a[1] - o[1]) / 2);
    } else if (1 === t.__lastT) {
        d = 2 * s.dist(e, a);
        t.attr("scale", [
            t.scale[0],
            d
        ]);
    } else t.attr("scale", this._symbolScale);
    t.__lastT = t.__t;
    t.ignore = !1;
};
u.updateLayout = function(t, e) {
    this.childAt(0).updateLayout(t, e);
    var n = t.getItemModel(e).getModel("effect");
    this._updateEffectAnimation(t, n, e);
};
a.inherits(c, i.Group);
var A = c;
module.exports = A;
