import * as i from "./zrender-vector2.js";
import * as r from "./zrender-bezier-curve-math.js";
var a = Math.min, o = Math.max, s = Math.sin, l = Math.cos, c = 2 * Math.PI, u = i.create(), A = i.create(), h = i.create();
var d = [], f = [];
export const fromPoints = function(t, e, n) {
    if (0 !== t.length) {
        var i, r = t[0], s = r[0], l = r[0], c = r[1], u = r[1];
        for(i = 1; i < t.length; i++)r = t[i], s = a(s, r[0]), l = o(l, r[0]), c = a(c, r[1]), u = o(u, r[1]);
        e[0] = s;
        e[1] = c;
        n[0] = l;
        n[1] = u;
    }
};
export const fromLine = function(t, e, n, i, r, s) {
    r[0] = a(t, n);
    r[1] = a(e, i);
    s[0] = o(t, n);
    s[1] = o(e, i);
};
export const fromCubic = function(t, e, n, i, s, l, c, u, A, h) {
    var p, g = r.cubicExtrema, v = r.cubicAt, m = g(t, n, s, c, d);
    for(A[0] = 1 / 0, A[1] = 1 / 0, h[0] = -1 / 0, h[1] = -1 / 0, p = 0; p < m; p++){
        var y = v(t, n, s, c, d[p]);
        A[0] = a(y, A[0]);
        h[0] = o(y, h[0]);
    }
    for(m = g(e, i, l, u, f), p = 0; p < m; p++){
        var w = v(e, i, l, u, f[p]);
        A[1] = a(w, A[1]);
        h[1] = o(w, h[1]);
    }
    A[0] = a(t, A[0]);
    h[0] = o(t, h[0]);
    A[0] = a(c, A[0]);
    h[0] = o(c, h[0]);
    A[1] = a(e, A[1]);
    h[1] = o(e, h[1]);
    A[1] = a(u, A[1]);
    h[1] = o(u, h[1]);
};
export const fromQuadratic = function(t, e, n, i, s, l, c, u) {
    var A = r.quadraticExtremum, h = r.quadraticAt, d = o(a(A(t, n, s), 1), 0), f = o(a(A(e, i, l), 1), 0), p = h(t, n, s, d), g = h(e, i, l, f);
    c[0] = a(t, s, p);
    c[1] = a(e, l, g);
    u[0] = o(t, s, p);
    u[1] = o(e, l, g);
};
export const fromArc = function(t, e, n, r, a, o, d, f, p) {
    var g = i.min, v = i.max, m = Math.abs(a - o);
    if (m % c < 1e-4 && m > 1e-4) return f[0] = t - n, f[1] = e - r, p[0] = t + n, void (p[1] = e + r);
    if (u[0] = l(a) * n + t, u[1] = s(a) * r + e, A[0] = l(o) * n + t, A[1] = s(o) * r + e, g(f, u, A), v(p, u, A), (a %= c) < 0 && (a += c), (o %= c) < 0 && (o += c), a > o && !d ? o += c : a < o && d && (a += c), d) {
        var y = o;
        o = a;
        a = y;
    }
    for(var w = 0; w < o; w += Math.PI / 2)w > a && (h[0] = l(w) * n + t, h[1] = s(w) * r + e, g(f, h, f), v(p, h, p));
};
