import * as i from './zrender-util.js';
import r from './zrender-bounding-rect.js';
import * as a from './echarts-number-util.js';
import * as l from './echarts-layout.js';
import * as c from './echarts-tree-path-util.js';
var o = a.parsePercent, s = a.MAX_SAFE_INTEGER, u = Math.max, A = Math.min, h = i.retrieve, d = i.each, f = [
    "itemStyle",
    "borderWidth"
], p = [
    "itemStyle",
    "gapWidth"
], g = [
    "upperLabel",
    "show"
], v = [
    "upperLabel",
    "height"
], m = {
    seriesType: "treemap",
    reset: function(t, e, n, a) {
        var u = n.getWidth(), A = n.getHeight(), p = t.option, g = l.getLayoutRect(t.getBoxLayoutParams(), {
            width: n.getWidth(),
            height: n.getHeight()
        }), v = p.size || [], m = o(h(g.width, v[0]), u), w = o(h(g.height, v[1]), A), b = a && a.type, C = c.retrieveTargetInfo(a, [
            "treemapZoomToNode",
            "treemapRootToNode"
        ], t), _ = "treemapRender" === b || "treemapMove" === b ? a.rootRect : null, S = t.getViewRoot(), k = c.getPathToRoot(S);
        if ("treemapMove" !== b) {
            var I = "treemapZoomToNode" === b ? function(t, e, n, i, r) {
                var a, o = (e || {}).node, l = [
                    i,
                    r
                ];
                if (!o || o === n) return l;
                var c = i * r, u = c * t.option.zoomToNodeRatio;
                for(; a = o.parentNode;){
                    for(var A = 0, h = a.children, d = 0, p = h.length; d < p; d++)A += h[d].getValue();
                    var g = o.getValue();
                    if (0 === g) return l;
                    u *= A / g;
                    var v = a.getModel(), m = v.get(f);
                    (u += 4 * m * m + (3 * m + Math.max(m, B(v))) * Math.pow(u, .5)) > s && (u = s);
                    o = a;
                }
                u < c && (u = c);
                var y = Math.pow(u / c, .5);
                return [
                    i * y,
                    r * y
                ];
            }(t, C, S, m, w) : _ ? [
                _.width,
                _.height
            ] : [
                m,
                w
            ], L = p.sort;
            L && "asc" !== L && "desc" !== L && (L = "desc");
            var M = {
                squareRatio: p.squareRatio,
                sort: L,
                leafDepth: p.leafDepth
            };
            S.hostTree.clearLayouts();
            var T = {
                x: 0,
                y: 0,
                width: I[0],
                height: I[1],
                area: I[0] * I[1]
            };
            S.setLayout(T);
            y(S, M, !1, 0);
            T = S.getLayout();
            d(k, function(t, e) {
                var n = (k[e + 1] || S).getValue();
                t.setLayout(i.extend({
                    dataExtent: [
                        n,
                        n
                    ],
                    borderWidth: 0,
                    upperHeight: 0
                }, T));
            });
        }
        var D = t.getData().tree.root;
        D.setLayout(function(t, e, n) {
            if (e) return {
                x: e.x,
                y: e.y
            };
            var i = {
                x: 0,
                y: 0
            };
            if (!n) return i;
            var r = n.node, a = r.getLayout();
            if (!a) return i;
            var o = [
                a.width / 2,
                a.height / 2
            ], s = r;
            for(; s;){
                var l = s.getLayout();
                o[0] += l.x;
                o[1] += l.y;
                s = s.parentNode;
            }
            return {
                x: t.width / 2 - o[0],
                y: t.height / 2 - o[1]
            };
        }(g, _, C), !0);
        t.setLayoutInfo(g);
        x(D, new r(-g.x, -g.y, u, A), k, S, 0);
    }
};
function y(t, e, n, r) {
    var a, o;
    if (!t.isRemoved()) {
        var s = t.getLayout();
        a = s.width;
        o = s.height;
        var l = (x = t.getModel()).get(f), c = x.get(p) / 2, h = B(x), g = Math.max(l, h), v = l - c, m = g - c, x = t.getModel();
        t.setLayout({
            borderWidth: l,
            upperHeight: g,
            upperLabelHeight: h
        }, !0);
        var C = (a = u(a - 2 * v, 0)) * (o = u(o - v - m, 0)), _ = function(t, e, n, r, a, o) {
            var s = t.children || [], l = r.sort;
            "asc" !== l && "desc" !== l && (l = null);
            var c = null != r.leafDepth && r.leafDepth <= o;
            if (a && !c) return t.viewChildren = [];
            s = i.filter(s, function(t) {
                return !t.isRemoved();
            });
            (function(t, e) {
                e && t.sort(function(t, n) {
                    var i = "asc" === e ? t.getValue() - n.getValue() : n.getValue() - t.getValue();
                    return 0 === i ? "asc" === e ? t.dataIndex - n.dataIndex : n.dataIndex - t.dataIndex : i;
                });
            })(s, l);
            var u = function(t, e, n) {
                for(var i = 0, r = 0, a = e.length; r < a; r++)i += e[r].getValue();
                var o = t.get("visualDimension");
                if (e && e.length) if ("value" === o && n) s = [
                    e[e.length - 1].getValue(),
                    e[0].getValue()
                ], "asc" === n && s.reverse();
                else {
                    var s = [
                        1 / 0,
                        -1 / 0
                    ];
                    d(e, function(t) {
                        var e = t.getValue(o);
                        e < s[0] && (s[0] = e);
                        e > s[1] && (s[1] = e);
                    });
                }
                else s = [
                    NaN,
                    NaN
                ];
                return {
                    sum: i,
                    dataExtent: s
                };
            }(e, s, l);
            if (0 === u.sum) return t.viewChildren = [];
            if (u.sum = function(t, e, n, i, r) {
                if (!i) return n;
                for(var a = t.get("visibleMin"), o = r.length, s = o, l = o - 1; l >= 0; l--){
                    var c = r["asc" === i ? o - l - 1 : l].getValue();
                    c / n * e < a && (s = l, n -= c);
                }
                return "asc" === i ? r.splice(0, o - s) : r.splice(s, o - s), n;
            }(e, n, u.sum, l, s), 0 === u.sum) return t.viewChildren = [];
            for(var A = 0, h = s.length; A < h; A++){
                var f = s[A].getValue() / u.sum * n;
                s[A].setLayout({
                    area: f
                });
            }
            c && (s.length && t.setLayout({
                isLeafRoot: !0
            }, !0), s.length = 0);
            return t.viewChildren = s, t.setLayout({
                dataExtent: u.dataExtent
            }, !0), s;
        }(t, x, C, e, n, r);
        if (_.length) {
            var S = {
                x: v,
                y: m,
                width: a,
                height: o
            }, k = A(a, o), I = 1 / 0, L = [];
            L.area = 0;
            for(var M = 0, T = _.length; M < T;){
                var D = _[M];
                L.push(D);
                L.area += D.getLayout().area;
                var F = w(L, k, e.squareRatio);
                F <= I ? (M++, I = F) : (L.area -= L.pop().getLayout().area, b(L, k, S, c, !1), k = A(S.width, S.height), L.length = L.area = 0, I = 1 / 0);
            }
            if (L.length && b(L, k, S, c, !0), !n) {
                var E = x.get("childrenVisibleMin");
                null != E && C < E && (n = !0);
            }
            for(M = 0, T = _.length; M < T; M++)y(_[M], e, n, r + 1);
        }
    }
}
function w(t, e, n) {
    for(var i, r = 0, a = 1 / 0, o = 0, s = t.length; o < s; o++)(i = t[o].getLayout().area) && (i < a && (a = i), i > r && (r = i));
    var l = t.area * t.area, c = e * e * n;
    return l ? u(c * r / l, l / (c * a)) : 1 / 0;
}
function b(t, e, n, i, r) {
    var a = e === n.width ? 0 : 1, o = 1 - a, s = [
        "x",
        "y"
    ], l = [
        "width",
        "height"
    ], c = n[s[a]], h = e ? t.area / e : 0;
    (r || h > n[l[o]]) && (h = n[l[o]]);
    for(var d = 0, f = t.length; d < f; d++){
        var p = t[d], g = {}, v = h ? p.getLayout().area / h : 0, m = g[l[o]] = u(h - 2 * i, 0), y = n[s[a]] + n[l[a]] - c, w = d === f - 1 || y < v ? y : v, b = g[l[a]] = u(w - 2 * i, 0);
        g[s[o]] = n[s[o]] + A(i, m / 2);
        g[s[a]] = c + A(i, b / 2);
        c += w;
        p.setLayout(g, !0);
    }
    n[s[o]] += h;
    n[l[o]] -= h;
}
function x(t, e, n, i, a) {
    var o = t.getLayout(), s = n[a], l = s && s === t;
    if (!(s && !l || a === n.length && t !== i)) {
        t.setLayout({
            isInView: !0,
            invisible: !l && !e.intersect(o),
            isAboveViewRoot: l
        }, !0);
        var c = new r(e.x - o.x, e.y - o.y, e.width, e.height);
        d(t.viewChildren || [], function(t) {
            x(t, c, n, i, a + 1);
        });
    }
}
function B(t) {
    return t.get(g) ? t.get(v) : 0;
}
export default m;