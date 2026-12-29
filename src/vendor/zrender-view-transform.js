export function updateViewOnPan(t, e, n) {
    var i = t.target, r = i.position;
    r[0] += e;
    r[1] += n;
    i.dirty();
};
export function updateViewOnZoom(t, e, n, i) {
    var r = t.target, a = t.zoomLimit, o = r.position, s = r.scale, l = t.zoom = t.zoom || 1;
    if (l *= e, a) {
        var c = a.min || 0, u = a.max || 1 / 0;
        l = Math.max(Math.min(u, l), c);
    }
    var A = l / t.zoom;
    t.zoom = l;
    o[0] -= (n - o[0]) * (A - 1);
    o[1] -= (i - o[1]) * (A - 1);
    s[0] *= A;
    s[1] *= A;
    r.dirty();
};
