import Path from "./zrender-path.js";
import ShadowWorkaround from "./zrender-ie11-shadow-workaround.js";
var i = Path, r = ShadowWorkaround, a = i.extend({
    type: "sector",
    shape: {
        cx: 0,
        cy: 0,
        r0: 0,
        r: 0,
        startAngle: 0,
        endAngle: 2 * Math.PI,
        clockwise: !0
    },
    brush: r(i.prototype.brush),
    buildPath: function(t, e) {
        var n = e.cx, i = e.cy, r = Math.max(e.r0 || 0, 0), a = Math.max(e.r, 0), o = e.startAngle, s = e.endAngle, l = e.clockwise, c = Math.cos(o), u = Math.sin(o);
        t.moveTo(c * r + n, u * r + i);
        t.lineTo(c * a + n, u * a + i);
        t.arc(n, i, a, o, s, !l);
        t.lineTo(Math.cos(s) * r + n, Math.sin(s) * r + i);
        0 !== r && t.arc(n, i, r, s, o, l);
        t.closePath();
    }
});
export default a;
