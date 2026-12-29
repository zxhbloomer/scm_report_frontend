import i from "../vendor/zrender-polyline-smoothing.js";
import r from "../vendor/zrender-smooth-bezier.js";
export const buildPath = function(t, e, n) {
    var a = e.points, o = e.smooth;
    if (a && a.length >= 2) {
        if (o && "spline" !== o) {
            var s = r(a, o, n, e.smoothConstraint);
            t.moveTo(a[0][0], a[0][1]);
            for(var l = a.length, c = 0; c < (n ? l : l - 1); c++){
                var u = s[2 * c], A = s[2 * c + 1], h = a[(c + 1) % l];
                t.bezierCurveTo(u[0], u[1], A[0], A[1], h[0], h[1]);
            }
        } else {
            "spline" === o && (a = i(a, n));
            t.moveTo(a[0][0], a[0][1]);
            c = 1;
            for(var d = a.length; c < d; c++)t.lineTo(a[c][0], a[c][1]);
        }
        n && t.closePath();
    }
};
