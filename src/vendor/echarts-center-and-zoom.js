export function updateCenterAndZoom(t, e, n) {
    var i = t.getZoom(), r = t.getCenter(), a = e.zoom, o = t.dataToPoint(r);
    if (null != e.dx && null != e.dy) {
        o[0] -= e.dx;
        o[1] -= e.dy;
        r = t.pointToData(o);
        t.setCenter(r);
    }
    if (null != a) {
        if (n) {
            var s = n.min || 0, l = n.max || 1 / 0;
            a = Math.max(Math.min(i * a, l), s) / i;
        }
        t.scale[0] *= a;
        t.scale[1] *= a;
        var c = t.position, u = (e.originX - c[0]) * (a - 1), A = (e.originY - c[1]) * (a - 1);
        c[0] -= u;
        c[1] -= A;
        t.updateTransform();
        r = t.pointToData(o);
        t.setCenter(r);
        t.setZoom(a * i);
    }
    return {
        center: t.getCenter(),
        zoom: t.getZoom()
    };
};
