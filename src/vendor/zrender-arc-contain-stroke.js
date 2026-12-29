import { normalizeRadian as i } from "./zrender-normalize-radian.js";
var r = 2 * Math.PI;
export const containStroke = function(t, e, n, a, o, s, l, c, u) {
    if (0 === l) return !1;
    var A = l;
    c -= t;
    u -= e;
    var h = Math.sqrt(c * c + u * u);
    if (h - A > n || h + A < n) return !1;
    if (Math.abs(a - o) % r < 1e-4) return !0;
    if (s) {
        var d = a;
        a = i(o);
        o = i(d);
    } else a = i(a), o = i(o);
    a > o && (o += r);
    var f = Math.atan2(u, c);
    return f < 0 && (f += r), f >= a && f <= o || f + r >= a && f + r <= o;
};
