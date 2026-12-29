var i = require("./module-32.js"), r = require("./module-38.js").round;
function a(t, e, n) {
    var r = t.getArea(), a = t.getBaseAxis().isHorizontal(), o = r.x, s = r.y, l = r.width, c = r.height, u = n.get("lineStyle.width") || 2;
    o -= u / 2;
    s -= u / 2;
    l += u;
    c += u;
    o = Math.floor(o);
    l = Math.round(l);
    var A = new i.Rect({
        shape: {
            x: o,
            y: s,
            width: l,
            height: c
        }
    });
    return e && (A.shape[a ? "width" : "height"] = 0, i.initProps(A, {
        shape: {
            width: l,
            height: c
        }
    }, n)), A;
}
function o(t, e, n) {
    var a = t.getArea(), o = new i.Sector({
        shape: {
            cx: r(t.cx, 1),
            cy: r(t.cy, 1),
            r0: r(a.r0, 1),
            r: r(a.r, 1),
            startAngle: a.startAngle,
            endAngle: a.endAngle,
            clockwise: a.clockwise
        }
    });
    return e && (o.shape.endAngle = a.startAngle, i.initProps(o, {
        shape: {
            endAngle: a.endAngle
        }
    }, n)), o;
}
exports.createGridClipPath = a;
exports.createPolarClipPath = o;
exports.createClipPath = function(t, e, n) {
    return t ? "polar" === t.type ? o(t, e, n) : "cartesian2d" === t.type ? a(t, e, n) : null : null;
};
