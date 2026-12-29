import Path from "./zrender-path.js";
var i = Path.extend({
    type: "ring",
    shape: {
        cx: 0,
        cy: 0,
        r: 0,
        r0: 0
    },
    buildPath: function(t, e) {
        var n = e.cx, i = e.cy, r = 2 * Math.PI;
        t.moveTo(n + e.r, i);
        t.arc(n, i, e.r, 0, r, !1);
        t.moveTo(n + e.r0, i);
        t.arc(n, i, e.r0, 0, r, !0);
    }
});
export default i;
