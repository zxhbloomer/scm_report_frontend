import * as i from "./zrender-util.js";
export const layout = function(t, e, n) {
    n = n || {};
    var r = t.coordinateSystem, a = e.axis, o = {}, s = a.getAxesOnZeroOf()[0], l = a.position, c = s ? "onZero" : l, u = a.dim, A = r.getRect(), h = [
        A.x,
        A.x + A.width,
        A.y,
        A.y + A.height
    ], d = {
        left: 0,
        right: 1,
        top: 0,
        bottom: 1,
        onZero: 2
    }, f = e.get("offset") || 0, p = "x" === u ? [
        h[2] - f,
        h[3] + f
    ] : [
        h[0] - f,
        h[1] + f
    ];
    if (s) {
        var g = s.toGlobalCoord(s.dataToCoord(0));
        p[d.onZero] = Math.max(Math.min(g, p[1]), p[0]);
    }
    o.position = [
        "y" === u ? p[d[c]] : h[0],
        "x" === u ? p[d[c]] : h[3]
    ];
    o.rotation = Math.PI / 2 * ("x" === u ? 0 : 1);
    o.labelDirection = o.tickDirection = o.nameDirection = ({
        top: -1,
        bottom: 1,
        left: -1,
        right: 1
    })[l];
    o.labelOffset = s ? p[d[l]] - p[d.onZero] : 0;
    e.get("axisTick.inside") && (o.tickDirection = -o.tickDirection);
    i.retrieve(n.labelInside, e.get("axisLabel.inside")) && (o.labelDirection = -o.labelDirection);
    var v = e.get("axisLabel.rotate");
    return o.labelRotate = "top" === c ? -v : v, o.z2 = 1, o;
};
