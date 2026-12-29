var n = Math.round;
function i(t, e, i) {
    if (!e) return t;
    var r = n(2 * t);
    return (r + n(e)) % 2 == 0 ? r / 2 : (r + (i ? 1 : -1)) / 2;
}
export const subPixelOptimizeLine = function(t, e, r) {
    if (e) {
        var a = e.x1, o = e.x2, s = e.y1, l = e.y2;
        t.x1 = a;
        t.x2 = o;
        t.y1 = s;
        t.y2 = l;
        var c = r && r.lineWidth;
        c && (n(2 * a) === n(2 * o) && (t.x1 = t.x2 = i(a, c, !0)), n(2 * s) === n(2 * l) && (t.y1 = t.y2 = i(s, c, !0)));
    }
};
export const subPixelOptimizeRect = function(t, e, n) {
    if (e) {
        var r = e.x, a = e.y, o = e.width, s = e.height;
        t.x = r;
        t.y = a;
        t.width = o;
        t.height = s;
        var l = n && n.lineWidth;
        l && (t.x = i(r, l, !0), t.y = i(a, l, !0), t.width = Math.max(i(r + o, l, !1) - t.x, 0 === o ? 0 : 1), t.height = Math.max(i(a + s, l, !1) - t.y, 0 === s ? 0 : 1));
    }
};
export const subPixelOptimize = i;
