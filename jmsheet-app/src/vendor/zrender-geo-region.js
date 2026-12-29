import i from "./zrender-bounding-rect.js";
import * as r from "./zrender-path-projection-bounds.js";
import * as a from "./zrender-vector2.js";
import * as o from "./zrender-path-contain.js";
function s(t, e, n) {
    if (this.name = t, this.geometries = e, n) n = [
        n[0],
        n[1]
    ];
    else {
        var i = this.getBoundingRect();
        n = [
            i.x + i.width / 2,
            i.y + i.height / 2
        ];
    }
    this.center = n;
}
s.prototype = {
    constructor: s,
    properties: null,
    getBoundingRect: function() {
        var t = this._rect;
        if (t) return t;
        for(var e = Number.MAX_VALUE, n = [
            e,
            e
        ], o = [
            -e,
            -e
        ], s = [], l = [], c = this.geometries, u = 0; u < c.length; u++)if ("polygon" === c[u].type) {
            var A = c[u].exterior;
            r.fromPoints(A, s, l);
            a.min(n, n, s);
            a.max(o, o, l);
        }
        return 0 === u && (n[0] = n[1] = o[0] = o[1] = 0), this._rect = new i(n[0], n[1], o[0] - n[0], o[1] - n[1]);
    },
    contain: function(t) {
        var e = this.getBoundingRect(), n = this.geometries;
        if (!e.contain(t[0], t[1])) return !1;
        t: for(var i = 0, r = n.length; i < r; i++)if ("polygon" === n[i].type) {
            var a = n[i].exterior, s = n[i].interiors;
            if (o.contain(a, t[0], t[1])) {
                for(var l = 0; l < (s ? s.length : 0); l++)if (o.contain(s[l])) continue t;
                return !0;
            }
        }
        return !1;
    },
    transformTo: function(t, e, n, r) {
        var o = this.getBoundingRect(), s = o.width / o.height;
        n ? r || (r = n / s) : n = s * r;
        for(var l = new i(t, e, n, r), c = o.calculateTransform(l), u = this.geometries, A = 0; A < u.length; A++)if ("polygon" === u[A].type) {
            for(var h = u[A].exterior, d = u[A].interiors, f = 0; f < h.length; f++)a.applyTransform(h[f], h[f], c);
            for(var p = 0; p < (d ? d.length : 0); p++)for(f = 0; f < d[p].length; f++)a.applyTransform(d[p][f], d[p][f], c);
        }
        (o = this._rect).copy(l);
        this.center = [
            o.x + o.width / 2,
            o.y + o.height / 2
        ];
    },
    cloneShallow: function(t) {
        null == t && (t = this.name);
        var e = new s(t, this.geometries, this.center);
        return e._rect = this._rect, e.transformTo = null, e;
    }
};
var l = s;
export default l;
