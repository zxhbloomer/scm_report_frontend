require("./module-51.js").__DEV__;
var i = require("./module-61.js"), r = require("./module-38.js"), a = r.parsePercent, o = r.linearMap;
module.exports = function(t, e, n) {
    t.eachSeriesByType("funnel", function(t) {
        var n = t.getData(), r = n.mapDimension("value"), s = t.get("sort"), l = function(t, e) {
            return i.getLayoutRect(t.getBoxLayoutParams(), {
                width: e.getWidth(),
                height: e.getHeight()
            });
        }(t, e), c = function(t, e) {
            for(var n = t.mapDimension("value"), i = t.mapArray(n, function(t) {
                return t;
            }), r = [], a = "ascending" === e, o = 0, s = t.count(); o < s; o++)r[o] = o;
            return "function" == typeof e ? r.sort(e) : "none" !== e && r.sort(function(t, e) {
                return a ? i[t] - i[e] : i[e] - i[t];
            }), r;
        }(n, s), u = t.get("orient"), A = l.width, h = l.height, d = l.x, f = l.y, p = "horizontal" === u ? [
            a(t.get("minSize"), h),
            a(t.get("maxSize"), h)
        ] : [
            a(t.get("minSize"), A),
            a(t.get("maxSize"), A)
        ], g = n.getDataExtent(r), v = t.get("min"), m = t.get("max");
        null == v && (v = Math.min(g[0], 0));
        null == m && (m = g[1]);
        var y = t.get("funnelAlign"), w = t.get("gap"), b = (("horizontal" === u ? A : h) - w * (n.count() - 1)) / n.count(), x = function(t, e) {
            if ("horizontal" === u) {
                var i, a = n.get(r, t) || 0, s = o(a, [
                    v,
                    m
                ], p, !0);
                switch(y){
                    case "top":
                        i = f;
                        break;
                    case "center":
                        i = f + (h - s) / 2;
                        break;
                    case "bottom":
                        i = f + (h - s);
                }
                return [
                    [
                        e,
                        i
                    ],
                    [
                        e,
                        i + s
                    ]
                ];
            }
            a = n.get(r, t) || 0;
            var l, c = o(a, [
                v,
                m
            ], p, !0);
            switch(y){
                case "left":
                    l = d;
                    break;
                case "center":
                    l = d + (A - c) / 2;
                    break;
                case "right":
                    l = d + A - c;
            }
            return [
                [
                    l,
                    e
                ],
                [
                    l + c,
                    e
                ]
            ];
        };
        "ascending" === s && (b = -b, w = -w, "horizontal" === u ? d += A : f += h, c = c.reverse());
        for(var B = 0; B < c.length; B++){
            var C = c[B], _ = c[B + 1], S = n.getItemModel(C);
            if ("horizontal" === u) {
                var k = S.get("itemStyle.width");
                null == k ? k = b : (k = a(k, A), "ascending" === s && (k = -k));
                var I = x(C, d), L = x(_, d + k);
                d += k + w;
                n.setItemLayout(C, {
                    points: I.concat(L.slice().reverse())
                });
            } else {
                var M = S.get("itemStyle.height");
                null == M ? M = b : (M = a(M, h), "ascending" === s && (M = -M));
                I = x(C, "horizontal" === u ? d : f);
                L = x(_, "horizontal" === u ? d + k : f + M);
                f += M + w;
                n.setItemLayout(C, {
                    points: I.concat(L.slice().reverse())
                });
            }
        }
        !function(t) {
            t.each(function(e) {
                var n, i, r, a, o = t.getItemModel(e), s = o.getModel("label").get("position"), l = o.get("orient"), c = o.getModel("labelLine"), u = t.getItemLayout(e), A = u.points, h = "inner" === s || "inside" === s || "center" === s || "insideLeft" === s || "insideRight" === s;
                if (h) "insideLeft" === s ? (i = (A[0][0] + A[3][0]) / 2 + 5, r = (A[0][1] + A[3][1]) / 2, n = "left") : "insideRight" === s ? (i = (A[1][0] + A[2][0]) / 2 - 5, r = (A[1][1] + A[2][1]) / 2, n = "right") : (i = (A[0][0] + A[1][0] + A[2][0] + A[3][0]) / 4, r = (A[0][1] + A[1][1] + A[2][1] + A[3][1]) / 4, n = "center"), a = [
                    [
                        i,
                        r
                    ],
                    [
                        i,
                        r
                    ]
                ];
                else {
                    var d, f, p, g, v = c.get("length");
                    "left" === s ? (d = (A[3][0] + A[0][0]) / 2, f = (A[3][1] + A[0][1]) / 2, i = (p = d - v) - 5, n = "right") : "right" === s ? (d = (A[1][0] + A[2][0]) / 2, f = (A[1][1] + A[2][1]) / 2, i = (p = d + v) + 5, n = "left") : "top" === s ? (d = (A[3][0] + A[0][0]) / 2, r = (g = (f = (A[3][1] + A[0][1]) / 2) - v) - 5, n = "center") : "bottom" === s ? (d = (A[1][0] + A[2][0]) / 2, r = (g = (f = (A[1][1] + A[2][1]) / 2) + v) + 5, n = "center") : "rightTop" === s ? (d = "horizontal" === l ? A[3][0] : A[1][0], f = "horizontal" === l ? A[3][1] : A[1][1], "horizontal" === l ? (r = (g = f - v) - 5, n = "center") : (i = (p = d + v) + 5, n = "top")) : "rightBottom" === s ? (d = A[2][0], f = A[2][1], "horizontal" === l ? (r = (g = f + v) + 5, n = "center") : (i = (p = d + v) + 5, n = "bottom")) : "leftTop" === s ? (d = A[0][0], f = "horizontal" === l ? A[0][1] : A[1][1], "horizontal" === l ? (r = (g = f - v) - 5, n = "center") : (i = (p = d - v) - 5, n = "right")) : "leftBottom" === s ? (d = "horizontal" === l ? A[1][0] : A[3][0], f = "horizontal" === l ? A[1][1] : A[2][1], "horizontal" === l ? (r = (g = f + v) + 5, n = "center") : (i = (p = d - v) - 5, n = "right")) : (d = (A[1][0] + A[2][0]) / 2, f = (A[1][1] + A[2][1]) / 2, "horizontal" === l ? (r = (g = f + v) + 5, n = "center") : (i = (p = d + v) + 5, n = "left"));
                    "horizontal" === l ? i = p = d : r = g = f;
                    a = [
                        [
                            d,
                            f
                        ],
                        [
                            p,
                            g
                        ]
                    ];
                }
                u.label = {
                    linePoints: a,
                    x: i,
                    y: r,
                    verticalAlign: "middle",
                    textAlign: n,
                    inside: h
                };
            });
        }(n);
    });
};
