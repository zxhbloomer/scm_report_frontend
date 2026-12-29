var i = require("./module-62.js"), r = require("./module-372.js"), a = require("./module-32.js"), o = require("./module-298.js"), s = require("./module-90.js"), l = require("./module-152.js"), c = require("./module-177.js"), u = r.extend({
    makeElOption: function(t, e, n, r, c) {
        var u = n.axis;
        "angle" === u.dim && (this.animationThreshold = Math.PI / 18);
        var h, d = u.polar, f = d.getOtherAxis(u).getExtent();
        h = u["dataTo" + i.capitalFirst(u.dim)](e);
        var p = r.get("type");
        if (p && "none" !== p) {
            var g = o.buildElStyle(r), v = A[p](u, d, h, f, g);
            v.style = g;
            t.graphicKey = v.type;
            t.pointer = v;
        }
        var m = function(t, e, n, i, r) {
            var o = e.axis, c = o.dataToCoord(t), u = i.getAngleAxis().getExtent()[0];
            u = u / 180 * Math.PI;
            var A, h, d, f = i.getRadiusAxis().getExtent();
            if ("radius" === o.dim) {
                var p = s.create();
                s.rotate(p, p, u);
                s.translate(p, p, [
                    i.cx,
                    i.cy
                ]);
                A = a.applyTransform([
                    c,
                    -r
                ], p);
                var g = e.getModel("axisLabel").get("rotate") || 0, v = l.innerTextLayout(u, g * Math.PI / 180, -1);
                h = v.textAlign;
                d = v.textVerticalAlign;
            } else {
                var m = f[1];
                A = i.coordToPoint([
                    m + r,
                    c
                ]);
                var y = i.cx, w = i.cy;
                h = Math.abs(A[0] - y) / m < .3 ? "center" : A[0] > y ? "left" : "right";
                d = Math.abs(A[1] - w) / m < .3 ? "middle" : A[1] > w ? "top" : "bottom";
            }
            return {
                position: A,
                align: h,
                verticalAlign: d
            };
        }(e, n, 0, d, r.get("label.margin"));
        o.buildLabelElOption(t, n, r, c, m);
    }
});
var A = {
    line: function(t, e, n, i, r) {
        return "angle" === t.dim ? {
            type: "Line",
            shape: o.makeLineShape(e.coordToPoint([
                i[0],
                n
            ]), e.coordToPoint([
                i[1],
                n
            ]))
        } : {
            type: "Circle",
            shape: {
                cx: e.cx,
                cy: e.cy,
                r: n
            }
        };
    },
    shadow: function(t, e, n, i, r) {
        var a = Math.max(1, t.getBandWidth()), s = Math.PI / 180;
        return "angle" === t.dim ? {
            type: "Sector",
            shape: o.makeSectorShape(e.cx, e.cy, i[0], i[1], (-n - a / 2) * s, (a / 2 - n) * s)
        } : {
            type: "Sector",
            shape: o.makeSectorShape(e.cx, e.cy, n - a / 2, n + a / 2, 0, 2 * Math.PI)
        };
    }
};
c.registerAxisPointerClass("PolarAxisPointer", u);
var h = u;
module.exports = h;
