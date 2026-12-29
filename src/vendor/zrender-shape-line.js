import Path from "./zrender-path.js";
import * as SubPixelOptimize from "./zrender-subpixel-optimize.js";
var i = Path, r = SubPixelOptimize.subPixelOptimizeLine, a = {}, o = i.extend({
    type: "line",
    shape: {
        x1: 0,
        y1: 0,
        x2: 0,
        y2: 0,
        percent: 1
    },
    style: {
        stroke: "#000",
        fill: null
    },
    buildPath: function(t, e) {
        var n, i, o, s;
        this.subPixelOptimize ? (r(a, e, this.style), n = a.x1, i = a.y1, o = a.x2, s = a.y2) : (n = e.x1, i = e.y1, o = e.x2, s = e.y2);
        var l = e.percent;
        0 !== l && (t.moveTo(n, i), l < 1 && (o = n * (1 - l) + o * l, s = i * (1 - l) + s * l), t.lineTo(o, s));
    },
    pointAt: function(t) {
        var e = this.shape;
        return [
            e.x1 * (1 - t) + e.x2 * t,
            e.y1 * (1 - t) + e.y2 * t
        ];
    }
});
export default o;
