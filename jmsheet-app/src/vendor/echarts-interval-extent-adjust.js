function n(t, e) {
    var n = t[e] - t[1 - e];
    return {
        span: Math.abs(n),
        sign: n > 0 ? -1 : n < 0 ? 1 : e ? -1 : 1
    };
}
function i(t, e) {
    return Math.min(null != e[1] ? e[1] : 1 / 0, Math.max(null != e[0] ? e[0] : -1 / 0, t));
}
export default function(t, e, r, a, o, s) {
    t = t || 0;
    var l = r[1] - r[0];
    if (null != o && (o = i(o, [
        0,
        l
    ])), null != s && (s = Math.max(s, null != o ? o : 0)), "all" === a) {
        var c = Math.abs(e[1] - e[0]);
        c = i(c, [
            0,
            l
        ]);
        o = s = i(c, [
            o,
            s
        ]);
        a = 0;
    }
    e[0] = i(e[0], r);
    e[1] = i(e[1], r);
    var u = n(e, a);
    e[a] += t;
    var A = o || 0, h = r.slice();
    u.sign < 0 ? h[0] += A : h[1] -= A;
    e[a] = i(e[a], h);
    var d = n(e, a);
    return null != o && (d.sign !== u.sign || d.span < o) && (e[1 - a] = e[a] + u.sign * o), d = n(e, a), null != s && d.span > s && (e[1 - a] = e[a] + d.sign * s), e;
};
