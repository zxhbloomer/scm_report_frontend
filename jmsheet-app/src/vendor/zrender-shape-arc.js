import Path from "./zrender-path.js";
var i = Path.extend({
    type: "arc",
    shape: {
        cx: 0,
        cy: 0,
        r: 0,
        startAngle: 0,
        endAngle: 2 * Math.PI,
        clockwise: !0
    },
    style: {
        stroke: "#000",
        fill: null
    },
    buildPath: function(t, e) {
        var n = e.cx, i = e.cy, r = Math.max(e.r, 0), a = e.startAngle, o = e.endAngle, s = e.clockwise, l = Math.cos(a), c = Math.sin(a);
        t.moveTo(l * r + n, c * r + i);
        t.arc(n, i, r, a, o, !s);
    }
});
export default i;
