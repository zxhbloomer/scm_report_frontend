var i = require("./module-509.js"), r = require("./module-66.js"), a = require("./module-32.js").linePolygonIntersect;
function o(t) {
    var e = [
        "x",
        "y"
    ], n = [
        "width",
        "height"
    ];
    return {
        point: function(e, n, i) {
            if (e) {
                var r = i.range;
                return s(e[t], r);
            }
        },
        rect: function(i, r, a) {
            if (i) {
                var o = a.range, l = [
                    i[e[t]],
                    i[e[t]] + i[n[t]]
                ];
                return l[1] < l[0] && l.reverse(), s(l[0], o) || s(l[1], o) || s(o[0], l) || s(o[1], l);
            }
        }
    };
}
function s(t, e) {
    return e[0] <= t && t <= e[1];
}
var l = {
    lineX: o(0),
    lineY: o(1),
    rect: {
        point: function(t, e, n) {
            return t && n.boundingRect.contain(t[0], t[1]);
        },
        rect: function(t, e, n) {
            return t && n.boundingRect.intersect(t);
        }
    },
    polygon: {
        point: function(t, e, n) {
            return t && n.boundingRect.contain(t[0], t[1]) && i.contain(n.range, t[0], t[1]);
        },
        rect: function(t, e, n) {
            var o = n.range;
            if (!t || o.length <= 1) return !1;
            var s = t.x, l = t.y, c = t.width, u = t.height, A = o[0];
            return !!(i.contain(o, s, l) || i.contain(o, s + c, l) || i.contain(o, s, l + u) || i.contain(o, s + c, l + u) || r.create(t).contain(A[0], A[1]) || a(s, l, s + c, l, o) || a(s, l, s, l + u, o) || a(s + c, l, s + c, l + u, o) || a(s, l + u, s + c, l + u, o)) || void 0;
        }
    }
};
module.exports = l;
