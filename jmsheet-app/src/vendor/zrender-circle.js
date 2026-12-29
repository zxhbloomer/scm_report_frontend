import Path from "./zrender-path.js";

var Circle = Path.extend({
    type: "circle",
    shape: {
        cx: 0,
        cy: 0,
        r: 0
    },
    buildPath: function(t, e, n) {
        n && t.moveTo(e.cx + e.r, e.cy);
        t.arc(e.cx, e.cy, e.r, 0, 2 * Math.PI, !0);
    }
});

export default Circle;
