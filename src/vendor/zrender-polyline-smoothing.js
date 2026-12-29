import { distance as i } from "./zrender-vector2.js";
function r(t, e, n, i, r, a, o) {
    var s = .5 * (n - t), l = .5 * (i - e);
    return (2 * (e - n) + s + l) * o + (-3 * (e - n) - 2 * s - l) * a + s * r + e;
}
var exported = function(t, e) {
    for(var n = t.length, a = [], o = 0, s = 1; s < n; s++)o += i(t[s - 1], t[s]);
    var l = o / 2;
    for(l = l < n ? n : l, s = 0; s < l; s++){
        var c, u, A, h = s / (l - 1) * (e ? n : n - 1), d = Math.floor(h), f = h - d, p = t[d % n];
        e ? (c = t[(d - 1 + n) % n], u = t[(d + 1) % n], A = t[(d + 2) % n]) : (c = t[0 === d ? d : d - 1], u = t[d > n - 2 ? n - 1 : d + 1], A = t[d > n - 3 ? n - 1 : d + 2]);
        var g = f * f, v = f * g;
        a.push([
            r(c[0], p[0], u[0], A[0], f, g, v),
            r(c[1], p[1], u[1], A[1], f, g, v)
        ]);
    }
    return a;
};

export default exported;
