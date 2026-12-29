import i from "./zrender-shadow-dpr-scale.js";
import { ContextCachedBy as r } from "./zrender-context-cache-flags.js";
var a = [
    [
        "shadowBlur",
        0
    ],
    [
        "shadowOffsetX",
        0
    ],
    [
        "shadowOffsetY",
        0
    ],
    [
        "shadowColor",
        "#000"
    ],
    [
        "lineCap",
        "butt"
    ],
    [
        "lineJoin",
        "miter"
    ],
    [
        "miterLimit",
        10
    ]
], o = function(t) {
    this.extendFrom(t, !1);
};
function s(t, e, n) {
    var i = null == e.x ? 0 : e.x, r = null == e.x2 ? 1 : e.x2, a = null == e.y ? 0 : e.y, o = null == e.y2 ? 0 : e.y2;
    return e.global || (i = i * n.width + n.x, r = r * n.width + n.x, a = a * n.height + n.y, o = o * n.height + n.y), i = isNaN(i) ? 0 : i, r = isNaN(r) ? 1 : r, a = isNaN(a) ? 0 : a, o = isNaN(o) ? 0 : o, t.createLinearGradient(i, a, r, o);
}
function l(t, e, n) {
    var i = n.width, r = n.height, a = Math.min(i, r), o = null == e.x ? .5 : e.x, s = null == e.y ? .5 : e.y, l = null == e.r ? .5 : e.r;
    return e.global || (o = o * i + n.x, s = s * r + n.y, l *= a), t.createRadialGradient(o, s, 0, o, s, l);
}
o.prototype = {
    constructor: o,
    fill: "#000",
    stroke: null,
    opacity: 1,
    fillOpacity: null,
    strokeOpacity: null,
    lineDash: null,
    lineDashOffset: 0,
    shadowBlur: 0,
    shadowOffsetX: 0,
    shadowOffsetY: 0,
    lineWidth: 1,
    strokeNoScale: !1,
    text: null,
    font: null,
    textFont: null,
    fontStyle: null,
    fontWeight: null,
    fontSize: null,
    fontFamily: null,
    textTag: null,
    textFill: "#000",
    textStroke: null,
    textWidth: null,
    textHeight: null,
    textStrokeWidth: 0,
    textLineHeight: null,
    textPosition: "inside",
    textRect: null,
    textOffset: null,
    textAlign: null,
    textVerticalAlign: null,
    textDistance: 5,
    textShadowColor: "transparent",
    textShadowBlur: 0,
    textShadowOffsetX: 0,
    textShadowOffsetY: 0,
    textBoxShadowColor: "transparent",
    textBoxShadowBlur: 0,
    textBoxShadowOffsetX: 0,
    textBoxShadowOffsetY: 0,
    transformText: !1,
    textRotation: 0,
    textOrigin: null,
    textBackgroundColor: null,
    textBorderColor: null,
    textBorderWidth: 0,
    textBorderRadius: 0,
    textPadding: null,
    rich: null,
    truncate: null,
    blend: null,
    bind: function(t, e, n) {
        var o = this, s = n && n.style, l = !s || t.__attrCachedBy !== r.STYLE_BIND;
        t.__attrCachedBy = r.STYLE_BIND;
        for(var c = 0; c < a.length; c++){
            var u = a[c], A = u[0];
            (l || o[A] !== s[A]) && (t[A] = i(t, A, o[A] || u[1]));
        }
        if ((l || o.fill !== s.fill) && (t.fillStyle = o.fill), (l || o.stroke !== s.stroke) && (t.strokeStyle = o.stroke), (l || o.opacity !== s.opacity) && (t.globalAlpha = null == o.opacity ? 1 : o.opacity), (l || o.blend !== s.blend) && (t.globalCompositeOperation = o.blend || "source-over"), this.hasStroke()) {
            var h = o.lineWidth;
            t.lineWidth = h / (this.strokeNoScale && e && e.getLineScale ? e.getLineScale() : 1);
        }
    },
    hasFill: function() {
        var t = this.fill;
        return null != t && "none" !== t;
    },
    hasStroke: function() {
        var t = this.stroke;
        return null != t && "none" !== t && this.lineWidth > 0;
    },
    extendFrom: function(t, e) {
        if (t) for(var n in t)!t.hasOwnProperty(n) || !0 !== e && (!1 === e ? this.hasOwnProperty(n) : null == t[n]) || (this[n] = t[n]);
    },
    set: function(t, e) {
        "string" == typeof t ? this[t] = e : this.extendFrom(t, !0);
    },
    clone: function() {
        var t = new this.constructor;
        return t.extendFrom(this, !0), t;
    },
    getGradient: function(t, e, n) {
        for(var i = ("radial" === e.type ? l : s)(t, e, n), r = e.colorStops, a = 0; a < r.length; a++)i.addColorStop(r[a].offset, r[a].color);
        return i;
    }
};
for(var c = o.prototype, u = 0; u < a.length; u++){
    var A = a[u];
    A[0] in c || (c[A[0]] = A[1]);
}
o.getGradient = c.getGradient;
var h = o;
export default h;
