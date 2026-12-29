import Displayable from "./zrender-displayable.js";
import * as util from "./zrender-util.js";
import PathProxy from "./zrender-path-proxy.js";
import * as containPoint from "./zrender-path-contain-point.js";
import Pattern from "./zrender-pattern.js";
var i = Displayable, r = util, a = PathProxy, o = containPoint, s = Pattern.prototype.getCanvasPattern, l = Math.abs, c = new a(!0);
function u(t) {
    i.call(this, t);
    this.path = null;
}
u.prototype = {
    constructor: u,
    type: "path",
    __dirtyPath: !0,
    strokeContainThreshold: 5,
    segmentIgnoreThreshold: 0,
    subPixelOptimize: !1,
    brush: function(t, e) {
        var n, i = this.style, r = this.path || c, a = i.hasStroke(), o = i.hasFill(), l = i.fill, u = i.stroke, A = o && !!l.colorStops, h = a && !!u.colorStops, d = o && !!l.image, f = a && !!u.image;
        (i.bind(t, this, e), this.setTransform(t), this.__dirty) && (A && (n = n || this.getBoundingRect(), this._fillGradient = i.getGradient(t, l, n)), h && (n = n || this.getBoundingRect(), this._strokeGradient = i.getGradient(t, u, n)));
        A ? t.fillStyle = this._fillGradient : d && (t.fillStyle = s.call(l, t));
        h ? t.strokeStyle = this._strokeGradient : f && (t.strokeStyle = s.call(u, t));
        var p = i.lineDash, g = i.lineDashOffset, v = !!t.setLineDash, m = this.getGlobalScale();
        if (r.setScale(m[0], m[1], this.segmentIgnoreThreshold), this.__dirtyPath || p && !v && a ? (r.beginPath(t), p && !v && (r.setLineDash(p), r.setLineDashOffset(g)), this.buildPath(r, this.shape, !1), this.path && (this.__dirtyPath = !1)) : (t.beginPath(), this.path.rebuildPath(t)), o) if (null != i.fillOpacity) {
            var y = t.globalAlpha;
            t.globalAlpha = i.fillOpacity * i.opacity;
            r.fill(t);
            t.globalAlpha = y;
        } else r.fill(t);
        if (p && v && (t.setLineDash(p), t.lineDashOffset = g), a) if (null != i.strokeOpacity) {
            y = t.globalAlpha;
            t.globalAlpha = i.strokeOpacity * i.opacity;
            r.stroke(t);
            t.globalAlpha = y;
        } else r.stroke(t);
        p && v && t.setLineDash([]);
        null != i.text && (this.restoreTransform(t), this.drawRectText(t, this.getBoundingRect()));
    },
    buildPath: function(t, e, n) {},
    createPathProxy: function() {
        this.path = new a;
    },
    getBoundingRect: function() {
        var t = this._rect, e = this.style, n = !t;
        if (n) {
            var i = this.path;
            i || (i = this.path = new a);
            this.__dirtyPath && (i.beginPath(), this.buildPath(i, this.shape, !1));
            t = i.getBoundingRect();
        }
        if (this._rect = t, e.hasStroke()) {
            var r = this._rectWithStroke || (this._rectWithStroke = t.clone());
            if (this.__dirty || n) {
                r.copy(t);
                var o = e.lineWidth, s = e.strokeNoScale ? this.getLineScale() : 1;
                e.hasFill() || (o = Math.max(o, this.strokeContainThreshold || 4));
                s > 1e-10 && (r.width += o / s, r.height += o / s, r.x -= o / s / 2, r.y -= o / s / 2);
            }
            return r;
        }
        return t;
    },
    contain: function(t, e) {
        var n = this.transformCoordToLocal(t, e), i = this.getBoundingRect(), r = this.style;
        if (t = n[0], e = n[1], i.contain(t, e)) {
            var a = this.path.data;
            if (r.hasStroke()) {
                var s = r.lineWidth, l = r.strokeNoScale ? this.getLineScale() : 1;
                if (l > 1e-10 && (r.hasFill() || (s = Math.max(s, this.strokeContainThreshold)), o.containStroke(a, s / l, t, e))) return !0;
            }
            if (r.hasFill()) return o.contain(a, t, e);
        }
        return !1;
    },
    dirty: function(t) {
        null == t && (t = !0);
        t && (this.__dirtyPath = t, this._rect = null);
        this.__dirty = this.__dirtyText = !0;
        this.__zr && this.__zr.refresh();
        this.__clipTarget && this.__clipTarget.dirty();
    },
    animateShape: function(t) {
        return this.animate("shape", t);
    },
    attrKV: function(t, e) {
        "shape" === t ? (this.setShape(e), this.__dirtyPath = !0, this._rect = null) : i.prototype.attrKV.call(this, t, e);
    },
    setShape: function(t, e) {
        var n = this.shape;
        if (n) {
            if (r.isObject(t)) for(var i in t)t.hasOwnProperty(i) && (n[i] = t[i]);
            else n[t] = e;
            this.dirty(!0);
        }
        return this;
    },
    getLineScale: function() {
        var t = this.transform;
        return t && l(t[0] - 1) > 1e-10 && l(t[3] - 1) > 1e-10 ? Math.sqrt(l(t[0] * t[3] - t[2] * t[1])) : 1;
    }
};
u.extend = function(t) {
    var e = function(e) {
        u.call(this, e);
        t.style && this.style.extendFrom(t.style, !1);
        var n = t.shape;
        if (n) {
            this.shape = this.shape || {};
            var i = this.shape;
            for(var r in n)!i.hasOwnProperty(r) && n.hasOwnProperty(r) && (i[r] = n[r]);
        }
        t.init && t.init.call(this, e);
    };
    for(var n in r.inherits(e, u), t)"style" !== n && "shape" !== n && (e.prototype[n] = t[n]);
    return e;
};
r.inherits(u, i);
var A = u;
export default A;
