var i = require("./module-372.js"), r = require("./module-298.js"), a = require("./module-536.js"), o = require("./module-177.js"), s = [
    "x",
    "y"
], l = [
    "width",
    "height"
], c = i.extend({
    makeElOption: function(t, e, n, i, o) {
        var s = n.axis, l = s.coordinateSystem, c = h(l, 1 - A(s)), d = l.dataToPoint(e)[0], f = i.get("type");
        if (f && "none" !== f) {
            var p = r.buildElStyle(i), g = u[f](s, d, c);
            g.style = p;
            t.graphicKey = g.type;
            t.pointer = g;
        }
        var v = a.layout(n);
        r.buildCartesianSingleLabelElOption(e, t, v, n, i, o);
    },
    getHandleTransform: function(t, e, n) {
        var i = a.layout(e, {
            labelInside: !1
        });
        return i.labelMargin = n.get("handle.margin"), {
            position: r.getTransformedPosition(e.axis, t, i),
            rotation: i.rotation + (i.labelDirection < 0 ? Math.PI : 0)
        };
    },
    updateHandleTransform: function(t, e, n, i) {
        var r = n.axis, a = r.coordinateSystem, o = A(r), s = h(a, o), l = t.position;
        l[o] += e[o];
        l[o] = Math.min(s[1], l[o]);
        l[o] = Math.max(s[0], l[o]);
        var c = h(a, 1 - o), u = (c[1] + c[0]) / 2, d = [
            u,
            u
        ];
        return d[o] = l[o], {
            position: l,
            rotation: t.rotation,
            cursorPoint: d,
            tooltipOption: {
                verticalAlign: "middle"
            }
        };
    }
}), u = {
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
            ], A(t))
        };
    },
    shadow: function(t, e, n) {
        var i = t.getBandWidth(), a = n[1] - n[0];
        return {
            type: "Rect",
            shape: r.makeRectShape([
                e - i / 2,
                n[0]
            ], [
                i,
                a
            ], A(t))
        };
    }
};
function A(t) {
    return t.isHorizontal() ? 0 : 1;
}
function h(t, e) {
    var n = t.getRect();
    return [
        n[s[e]],
        n[s[e]] + n[l[e]]
    ];
}
o.registerAxisPointerClass("SingleAxisPointer", c);
var d = c;
module.exports = d;
