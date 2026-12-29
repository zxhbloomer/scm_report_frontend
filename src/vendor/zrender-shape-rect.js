import Path from "./zrender-path.js";
import * as SubPixelOptimize from "./zrender-subpixel-optimize.js";
import * as RoundedRectPath from "./zrender-rounded-rect-path.js";
var i = Path, r = RoundedRectPath, a = SubPixelOptimize.subPixelOptimizeRect, o = {}, s = i.extend({
    type: "rect",
    shape: {
        r: 0,
        x: 0,
        y: 0,
        width: 0,
        height: 0
    },
    buildPath: function(t, e) {
        var n, i, s, l;
        this.subPixelOptimize ? (a(o, e, this.style), n = o.x, i = o.y, s = o.width, l = o.height, o.r = e.r, e = o) : (n = e.x, i = e.y, s = e.width, l = e.height);
        e.r ? r.buildPath(t, e) : t.rect(n, i, s, l);
        t.closePath();
    }
});
export default s;
