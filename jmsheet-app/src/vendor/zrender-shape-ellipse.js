import Path from "./zrender-path.js";
var i = Path.extend({
    type: "ellipse",
    shape: {
        cx: 0,
        cy: 0,
        rx: 0,
        ry: 0
    },
    buildPath: function(t, e) {
        var n = .5522848, i = e.cx, r = e.cy, a = e.rx, o = e.ry, s = a * n, l = o * n;
        t.moveTo(i - a, r);
        t.bezierCurveTo(i - a, r - l, i - s, r - o, i, r - o);
        t.bezierCurveTo(i + s, r - o, i + a, r - l, i + a, r);
        t.bezierCurveTo(i + a, r + l, i + s, r + o, i, r + o);
        t.bezierCurveTo(i - s, r + o, i - a, r + l, i - a, r);
        t.closePath();
    }
});
export default i;
