import * as Vector2 from "./zrender-vector2.js";
import Path from "./zrender-path.js";
import * as BezierMath from "./zrender-bezier-curve-math.js";
var i = Path, r = Vector2, a = BezierMath, o = a.quadraticSubdivide, s = a.cubicSubdivide, l = a.quadraticAt, c = a.cubicAt, u = a.quadraticDerivativeAt, A = a.cubicDerivativeAt, h = [];
function d(t, e, n) {
    var i = t.cpx2, r = t.cpy2;
    return null === i || null === r ? [
        (n ? A : c)(t.x1, t.cpx1, t.cpx2, t.x2, e),
        (n ? A : c)(t.y1, t.cpy1, t.cpy2, t.y2, e)
    ] : [
        (n ? u : l)(t.x1, t.cpx1, t.x2, e),
        (n ? u : l)(t.y1, t.cpy1, t.y2, e)
    ];
}
var f = i.extend({
    type: "bezier-curve",
    shape: {
        x1: 0,
        y1: 0,
        x2: 0,
        y2: 0,
        cpx1: 0,
        cpy1: 0,
        percent: 1
    },
    style: {
        stroke: "#000",
        fill: null
    },
    buildPath: function(t, e) {
        var n = e.x1, i = e.y1, r = e.x2, a = e.y2, l = e.cpx1, c = e.cpy1, u = e.cpx2, A = e.cpy2, d = e.percent;
        0 !== d && (t.moveTo(n, i), null == u || null == A ? (d < 1 && (o(n, l, r, d, h), l = h[1], r = h[2], o(i, c, a, d, h), c = h[1], a = h[2]), t.quadraticCurveTo(l, c, r, a)) : (d < 1 && (s(n, l, u, r, d, h), l = h[1], u = h[2], r = h[3], s(i, c, A, a, d, h), c = h[1], A = h[2], a = h[3]), t.bezierCurveTo(l, c, u, A, r, a)));
    },
    pointAt: function(t) {
        return d(this.shape, t, !1);
    },
    tangentAt: function(t) {
        var e = d(this.shape, t, !0);
        return r.normalize(e, e);
    }
});
export default f;
