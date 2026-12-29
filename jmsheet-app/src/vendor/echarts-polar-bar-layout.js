import * as i from "./zrender-util.js";
import { parsePercent as r } from "./echarts-number-util.js";
import { isDimensionStacked as a } from "./echarts-data-stack.js";
function o(t) {
    return t.get("stack") || "__ec_stack_" + t.seriesIndex;
}
function s(t, e) {
    return e.dim + t.model.componentIndex;
}
var l = function(t, e, n) {
    var l = {}, c = function(t) {
        var e = {};
        i.each(t, function(t, n) {
            var i = t.getData(), a = t.coordinateSystem, l = a.getBaseAxis(), c = s(a, l), u = l.getExtent(), A = "category" === l.type ? l.getBandWidth() : Math.abs(u[1] - u[0]) / i.count(), h = e[c] || {
                bandWidth: A,
                remainedWidth: A,
                autoWidthCount: 0,
                categoryGap: "20%",
                gap: "30%",
                stacks: {}
            }, d = h.stacks;
            e[c] = h;
            var f = o(t);
            d[f] || h.autoWidthCount++;
            d[f] = d[f] || {
                width: 0,
                maxWidth: 0
            };
            var p = r(t.get("barWidth"), A), g = r(t.get("barMaxWidth"), A), v = t.get("barGap"), m = t.get("barCategoryGap");
            p && !d[f].width && (p = Math.min(h.remainedWidth, p), d[f].width = p, h.remainedWidth -= p);
            g && (d[f].maxWidth = g);
            null != v && (h.gap = v);
            null != m && (h.categoryGap = m);
        });
        var n = {};
        return i.each(e, function(t, e) {
            n[e] = {};
            var a = t.stacks, o = t.bandWidth, s = r(t.categoryGap, o), l = r(t.gap, 1), c = t.remainedWidth, u = t.autoWidthCount, A = (c - s) / (u + (u - 1) * l);
            A = Math.max(A, 0);
            i.each(a, function(t, e) {
                var n = t.maxWidth;
                n && n < A && (n = Math.min(n, c), t.width && (n = Math.min(n, t.width)), c -= n, t.width = n, u--);
            });
            A = (c - s) / (u + (u - 1) * l);
            A = Math.max(A, 0);
            var h, d = 0;
            i.each(a, function(t, e) {
                t.width || (t.width = A);
                h = t;
                d += t.width * (1 + l);
            });
            h && (d -= h.width * l);
            var f = -d / 2;
            i.each(a, function(t, i) {
                n[e][i] = n[e][i] || {
                    offset: f,
                    width: t.width
                };
                f += t.width * (1 + l);
            });
        }), n;
    }(i.filter(e.getSeriesByType(t), function(t) {
        return !e.isSeriesFiltered(t) && t.coordinateSystem && "polar" === t.coordinateSystem.type;
    }));
    e.eachSeriesByType(t, function(t) {
        if ("polar" === t.coordinateSystem.type) {
            var e = t.getData(), n = t.coordinateSystem, i = n.getBaseAxis(), r = s(n, i), u = o(t), A = c[r][u], h = A.offset, d = A.width, f = n.getOtherAxis(i), p = t.coordinateSystem.cx, g = t.coordinateSystem.cy, v = t.get("barMinHeight") || 0, m = t.get("barMinAngle") || 0;
            l[u] = l[u] || [];
            for(var y = e.mapDimension(f.dim), w = e.mapDimension(i.dim), b = a(e, y), x = "radius" !== i.dim || !t.get("roundCap", !0), B = "radius" === f.dim ? f.dataToRadius(0) : f.dataToAngle(0), C = 0, _ = e.count(); C < _; C++){
                var S, k, I, L, M = e.get(y, C), T = e.get(w, C), D = M >= 0 ? "p" : "n", F = B;
                if (b && (l[u][T] || (l[u][T] = {
                    p: B,
                    n: B
                }), F = l[u][T][D]), "radius" === f.dim) {
                    var E = f.dataToRadius(M) - B, O = i.dataToAngle(T);
                    Math.abs(E) < v && (E = (E < 0 ? -1 : 1) * v);
                    S = F;
                    k = F + E;
                    L = (I = O - h) - d;
                    b && (l[u][T][D] = k);
                } else {
                    var P = f.dataToAngle(M, x) - B, N = i.dataToRadius(T);
                    Math.abs(P) < m && (P = (P < 0 ? -1 : 1) * m);
                    k = (S = N + h) + d;
                    I = F;
                    L = F + P;
                    b && (l[u][T][D] = L);
                }
                e.setItemLayout(C, {
                    cx: p,
                    cy: g,
                    r0: S,
                    r: k,
                    startAngle: -I * Math.PI / 180,
                    endAngle: -L * Math.PI / 180
                });
            }
        }
    }, this);
};
export default l;
