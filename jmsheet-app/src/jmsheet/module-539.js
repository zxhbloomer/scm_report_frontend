var i = require("./module-372.js"), r = require("./module-298.js"), a = require("./module-514.js"), o = require("./module-177.js"), s = i.extend({
    makeElOption: function(t, e, n, i, o) {
        var s = n.axis, u = s.grid, A = i.get("type"), h = l(u, s).getOtherAxis(s).getGlobalExtent(), d = s.toGlobalCoord(s.dataToCoord(e, !0));
        if (A && "none" !== A) {
            var f = r.buildElStyle(i), p = c[A](s, d, h);
            p.style = f;
            t.graphicKey = p.type;
            t.pointer = p;
        }
        var g = a.layout(u.model, n);
        r.buildCartesianSingleLabelElOption(e, t, g, n, i, o);
    },
    getHandleTransform: function(t, e, n) {
        var i = a.layout(e.axis.grid.model, e, {
            labelInside: !1
        });
        return i.labelMargin = n.get("handle.margin"), {
            position: r.getTransformedPosition(e.axis, t, i),
            rotation: i.rotation + (i.labelDirection < 0 ? Math.PI : 0)
        };
    },
    updateHandleTransform: function(t, e, n, i) {
        var r = n.axis, a = r.grid, o = r.getGlobalExtent(!0), s = l(a, r).getOtherAxis(r).getGlobalExtent(), c = "x" === r.dim ? 0 : 1, u = t.position;
        u[c] += e[c];
        u[c] = Math.min(o[1], u[c]);
        u[c] = Math.max(o[0], u[c]);
        var A = (s[1] + s[0]) / 2, h = [
            A,
            A
        ];
        h[c] = u[c];
        return {
            position: u,
            rotation: t.rotation,
            cursorPoint: h,
            tooltipOption: [
                {
                    verticalAlign: "middle"
                },
                {
                    align: "center"
                }
            ][c]
        };
    }
});
function l(t, e) {
    var n = {};
    return n[e.dim + "AxisIndex"] = e.index, t.getCartesian(n);
}
var c = {
    line: function(t, e, n) {
        return {
            type: "Line",
            subPixelOptimize: !0,
            shape: r.makeLineShape([
                e,
                n[0]
            ], [
                e,
                n[1]
            ], u(t))
        };
    },
    shadow: function(t, e, n) {
        var i = Math.max(1, t.getBandWidth()), a = n[1] - n[0];
        return {
            type: "Rect",
            shape: r.makeRectShape([
                e - i / 2,
                n[0]
            ], [
                i,
                a
            ], u(t))
        };
    }
};
function u(t) {
    return "x" === t.dim ? 0 : 1;
}
o.registerAxisPointerClass("CartesianAxisPointer", s);
var A = s;
module.exports = A;
