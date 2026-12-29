import Path from "./zrender-path.js";
var i = Path.extend({
    type: "echartsGaugePointer",
    shape: {
        angle: 0,
        width: 10,
        r: 10,
        x: 0,
        y: 0
    },
    buildPath: function(t, e) {
        var n = Math.cos, i = Math.sin, r = e.r, a = e.width, o = e.angle, s = e.x - n(o) * a * (a >= r / 3 ? 1 : 2), l = e.y - i(o) * a * (a >= r / 3 ? 1 : 2);
        o = e.angle - Math.PI / 2;
        t.moveTo(s, l);
        t.lineTo(e.x + n(o) * a, e.y + i(o) * a);
        t.lineTo(e.x + n(e.angle) * r, e.y + i(e.angle) * r);
        t.lineTo(e.x - n(o) * a, e.y - i(o) * a);
        t.lineTo(s, l);
    }
});
export default i;
