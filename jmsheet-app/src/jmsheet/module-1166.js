var i = require("./module-32.js").subPixelOptimize, r = require("./module-199.js"), a = require("./module-38.js").parsePercent, o = require("./module-3.js").retrieve2, s = "undefined" != typeof Float32Array ? Float32Array : Array, l = {
    seriesType: "candlestick",
    plan: r(),
    reset: function(t) {
        var e = t.coordinateSystem, n = t.getData(), r = function(t, e) {
            var n, i = t.getBaseAxis(), r = "category" === i.type ? i.getBandWidth() : (n = i.getExtent(), Math.abs(n[1] - n[0]) / e.count()), s = a(o(t.get("barMaxWidth"), r), r), l = a(o(t.get("barMinWidth"), 1), r), c = t.get("barWidth");
            return null != c ? a(c, r) : Math.max(Math.min(r / 2, s), l);
        }(t, n), l = [
            "x",
            "y"
        ], u = n.mapDimension(l[0]), A = n.mapDimension(l[1], !0), h = A[0], d = A[1], f = A[2], p = A[3];
        if (n.setLayout({
            candleWidth: r,
            isSimpleBox: r <= 1.3
        }), !(null == u || A.length < 4)) return {
            progress: t.pipelineContext.large ? function(t, n) {
                var i, r, a = new s(4 * t.count), o = 0, l = [], A = [];
                for(; null != (r = t.next());){
                    var g = n.get(u, r), v = n.get(h, r), m = n.get(d, r), y = n.get(f, r), w = n.get(p, r);
                    isNaN(g) || isNaN(y) || isNaN(w) ? (a[o++] = NaN, o += 3) : (a[o++] = c(n, r, v, m, d), l[0] = g, l[1] = y, i = e.dataToPoint(l, null, A), a[o++] = i ? i[0] : NaN, a[o++] = i ? i[1] : NaN, l[1] = w, i = e.dataToPoint(l, null, A), a[o++] = i ? i[1] : NaN);
                }
                n.setLayout("largePoints", a);
            } : function(t, n) {
                var a;
                for(; null != (a = t.next());){
                    var o = n.get(u, a), s = n.get(h, a), l = n.get(d, a), A = n.get(f, a), g = n.get(p, a), v = Math.min(s, l), m = Math.max(s, l), y = C(v, o), w = C(m, o), b = C(A, o), x = C(g, o), B = [];
                    _(B, w, 0);
                    _(B, y, 1);
                    B.push(k(x), k(w), k(b), k(y));
                    n.setItemLayout(a, {
                        sign: c(n, a, s, l, d),
                        initBaseline: s > l ? w[1] : y[1],
                        ends: B,
                        brushRect: S(A, g, o)
                    });
                }
                function C(t, n) {
                    var i = [];
                    return i[0] = n, i[1] = t, isNaN(n) || isNaN(t) ? [
                        NaN,
                        NaN
                    ] : e.dataToPoint(i);
                }
                function _(t, e, n) {
                    var a = e.slice(), o = e.slice();
                    a[0] = i(a[0] + r / 2, 1, !1);
                    o[0] = i(o[0] - r / 2, 1, !0);
                    n ? t.push(a, o) : t.push(o, a);
                }
                function S(t, e, n) {
                    var i = C(t, n), a = C(e, n);
                    return i[0] -= r / 2, a[0] -= r / 2, {
                        x: i[0],
                        y: i[1],
                        width: r,
                        height: a[1] - i[1]
                    };
                }
                function k(t) {
                    return t[0] = i(t[0], 1), t;
                }
            }
        };
    }
};
function c(t, e, n, i, r) {
    return n > i ? -1 : n < i ? 1 : e > 0 ? t.get(r, e - 1) <= i ? 1 : -1 : 1;
}
module.exports = l;
