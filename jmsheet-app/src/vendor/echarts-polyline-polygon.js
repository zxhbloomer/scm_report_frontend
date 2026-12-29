import * as Vector2 from "./zrender-vector2.js";
import Path from "./zrender-path.js";
import ShadowWorkaround from "./zrender-ie11-shadow-workaround.js";
var i = Path, r = Vector2, a = ShadowWorkaround, o = r.min, s = r.max, l = r.scaleAndAdd, c = r.copy, u = [], A = [], h = [];
function d(t) {
    return isNaN(t[0]) || isNaN(t[1]);
}
function f(t, e, n, i, r, a, o, s, l, c, u) {
    return "none" !== c && c ? p.apply(this, arguments) : g.apply(this, arguments);
}
function p(t, e, n, i, r, a, o, s, l, u, f) {
    for(var p = 0, g = n, v = 0; v < i; v++){
        var m = e[g];
        if (g >= r || g < 0) break;
        if (d(m)) {
            if (f) {
                g += a;
                continue;
            }
            break;
        }
        if (g === n) t[a > 0 ? "moveTo" : "lineTo"](m[0], m[1]);
        else if (l > 0) {
            var y = e[p], w = "y" === u ? 1 : 0, b = (m[w] - y[w]) * l;
            c(A, y);
            A[w] = y[w] + b;
            c(h, m);
            h[w] = m[w] - b;
            t.bezierCurveTo(A[0], A[1], h[0], h[1], m[0], m[1]);
        } else t.lineTo(m[0], m[1]);
        p = g;
        g += a;
    }
    return v;
}
function g(t, e, n, i, a, f, p, g, v, m, y) {
    for(var w = 0, b = n, x = 0; x < i; x++){
        var B = e[b];
        if (b >= a || b < 0) break;
        if (d(B)) {
            if (y) {
                b += f;
                continue;
            }
            break;
        }
        if (b === n) t[f > 0 ? "moveTo" : "lineTo"](B[0], B[1]), c(A, B);
        else if (v > 0) {
            var C = b + f, _ = e[C];
            if (y) for(; _ && d(e[C]);)_ = e[C += f];
            var S = .5, k = e[w];
            if (!(_ = e[C]) || d(_)) c(h, B);
            else {
                var I, L;
                if (d(_) && !y && (_ = B), r.sub(u, _, k), "x" === m || "y" === m) {
                    var M = "x" === m ? 0 : 1;
                    I = Math.abs(B[M] - k[M]);
                    L = Math.abs(B[M] - _[M]);
                } else I = r.dist(B, k), L = r.dist(B, _);
                l(h, B, u, -v * (1 - (S = L / (L + I))));
            }
            o(A, A, g);
            s(A, A, p);
            o(h, h, g);
            s(h, h, p);
            t.bezierCurveTo(A[0], A[1], h[0], h[1], B[0], B[1]);
            l(A, B, u, v * S);
        } else t.lineTo(B[0], B[1]);
        w = b;
        b += f;
    }
    return x;
}
function v(t, e) {
    var n = [
        1 / 0,
        1 / 0
    ], i = [
        -1 / 0,
        -1 / 0
    ];
    if (e) for(var r = 0; r < t.length; r++){
        var a = t[r];
        a[0] < n[0] && (n[0] = a[0]);
        a[1] < n[1] && (n[1] = a[1]);
        a[0] > i[0] && (i[0] = a[0]);
        a[1] > i[1] && (i[1] = a[1]);
    }
    return {
        min: e ? n : i,
        max: e ? i : n
    };
}
var m = i.extend({
    type: "ec-polyline",
    shape: {
        points: [],
        smooth: 0,
        smoothConstraint: !0,
        smoothMonotone: null,
        connectNulls: !1
    },
    style: {
        fill: null,
        stroke: "#000"
    },
    brush: a(i.prototype.brush),
    buildPath: function(t, e) {
        var n = e.points, i = 0, r = n.length, a = v(n, e.smoothConstraint);
        if (e.connectNulls) {
            for(; r > 0 && d(n[r - 1]); r--);
            for(; i < r && d(n[i]); i++);
        }
        for(; i < r;)i += f(t, n, i, r, r, 1, a.min, a.max, e.smooth, e.smoothMonotone, e.connectNulls) + 1;
    }
}), y = i.extend({
    type: "ec-polygon",
    shape: {
        points: [],
        stackedOnPoints: [],
        smooth: 0,
        stackedOnSmooth: 0,
        smoothConstraint: !0,
        smoothMonotone: null,
        connectNulls: !1
    },
    brush: a(i.prototype.brush),
    buildPath: function(t, e) {
        var n = e.points, i = e.stackedOnPoints, r = 0, a = n.length, o = e.smoothMonotone, s = v(n, e.smoothConstraint), l = v(i, e.smoothConstraint);
        if (e.connectNulls) {
            for(; a > 0 && d(n[a - 1]); a--);
            for(; r < a && d(n[r]); r++);
        }
        for(; r < a;){
            var c = f(t, n, r, a, a, 1, s.min, s.max, e.smooth, o, e.connectNulls);
            f(t, i, r + c - 1, c, a, -1, l.min, l.max, e.stackedOnSmooth, o, e.connectNulls);
            r += c + 1;
            t.closePath();
        }
    }
});
export { m as Polyline };
export { y as Polygon };
