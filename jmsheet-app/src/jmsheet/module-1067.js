var i = (0, require("./module-32.js").extendShape)({
    type: "sausage",
    shape: {
        cx: 0,
        cy: 0,
        r0: 0,
        r: 0,
        startAngle: 0,
        endAngle: 2 * Math.PI,
        clockwise: !0
    },
    buildPath: function(t, e) {
        var n = e.cx, i = e.cy, r = Math.max(e.r0 || 0, 0), a = Math.max(e.r, 0), o = .5 * (a - r), s = r + o, l = e.startAngle, c = e.endAngle, u = e.clockwise, A = Math.cos(l), h = Math.sin(l), d = Math.cos(c), f = Math.sin(c);
        (u ? c - l < 2 * Math.PI : l - c < 2 * Math.PI) && (t.moveTo(A * r + n, h * r + i), t.arc(A * s + n, h * s + i, o, -Math.PI + l, l, !u));
        t.arc(n, i, a, l, c, !u);
        t.moveTo(d * a + n, f * a + i);
        t.arc(d * s + n, f * s + i, o, c - 2 * Math.PI, c - Math.PI, !u);
        0 !== r && (t.arc(n, i, r, c, l, u), t.moveTo(A * r + n, f * r + i));
        t.closePath();
    }
});
module.exports = i;
