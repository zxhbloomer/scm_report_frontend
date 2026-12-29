import * as i from "./zrender-util.js";
import { parsePercent as r } from "./echarts-number-util.js";
import { isDimensionStacked as a } from "./echarts-data-stack.js";
import o from "./echarts-pipeline-large-detect.js";
var s = "__ec_stack_", l = "undefined" != typeof Float32Array ? Float32Array : Array;
function c(t) {
    return t.get("stack") || s + t.seriesIndex;
}
function u(t) {
    return t.dim + t.index;
}
function A(t, e) {
    var n = [];
    return e.eachSeriesByType(t, function(t) {
        g(t) && !v(t) && n.push(t);
    }), n;
}
function h(t) {
    var e = function(t) {
        var e = {};
        i.each(t, function(t) {
            var n = t.coordinateSystem.getBaseAxis();
            if ("time" === n.type || "value" === n.type) for(var i = t.getData(), r = n.dim + "_" + n.index, a = i.mapDimension(n.dim), o = 0, s = i.count(); o < s; ++o){
                var l = i.get(a, o);
                e[r] ? e[r].push(l) : e[r] = [
                    l
                ];
            }
        });
        var n = [];
        for(var r in e)if (e.hasOwnProperty(r)) {
            var a = e[r];
            if (a) {
                a.sort(function(t, e) {
                    return t - e;
                });
                for(var o = null, s = 1; s < a.length; ++s){
                    var l = a[s] - a[s - 1];
                    l > 0 && (o = null === o ? l : Math.min(o, l));
                }
                n[r] = o;
            }
        }
        return n;
    }(t), n = [];
    return i.each(t, function(t) {
        var i, a = t.coordinateSystem.getBaseAxis(), o = a.getExtent();
        if ("category" === a.type) i = a.getBandWidth();
        else if ("value" === a.type || "time" === a.type) {
            var s = a.dim + "_" + a.index, l = e[s], A = Math.abs(o[1] - o[0]), h = a.scale.getExtent(), d = Math.abs(h[1] - h[0]);
            i = l ? A / d * l : A;
        } else {
            var f = t.getData();
            i = Math.abs(o[1] - o[0]) / f.count();
        }
        var p = r(t.get("barWidth"), i), g = r(t.get("barMaxWidth"), i), v = r(t.get("barMinWidth") || 1, i), m = t.get("barGap"), y = t.get("barCategoryGap");
        n.push({
            bandWidth: i,
            barWidth: p,
            barMaxWidth: g,
            barMinWidth: v,
            barGap: m,
            barCategoryGap: y,
            axisKey: u(a),
            stackId: c(t)
        });
    }), d(n);
}
function d(t) {
    var e = {};
    i.each(t, function(t, n) {
        var i = t.axisKey, r = t.bandWidth, a = e[i] || {
            bandWidth: r,
            remainedWidth: r,
            autoWidthCount: 0,
            categoryGap: "20%",
            gap: "30%",
            stacks: {}
        }, o = a.stacks;
        e[i] = a;
        var s = t.stackId;
        o[s] || a.autoWidthCount++;
        o[s] = o[s] || {
            width: 0,
            maxWidth: 0
        };
        var l = t.barWidth;
        l && !o[s].width && (o[s].width = l, l = Math.min(a.remainedWidth, l), a.remainedWidth -= l);
        var c = t.barMaxWidth;
        c && (o[s].maxWidth = c);
        var u = t.barMinWidth;
        u && (o[s].minWidth = u);
        var A = t.barGap;
        null != A && (a.gap = A);
        var h = t.barCategoryGap;
        null != h && (a.categoryGap = h);
    });
    var n = {};
    return i.each(e, function(t, e) {
        n[e] = {};
        var a = t.stacks, o = t.bandWidth, s = r(t.categoryGap, o), l = r(t.gap, 1), c = t.remainedWidth, u = t.autoWidthCount, A = (c - s) / (u + (u - 1) * l);
        A = Math.max(A, 0);
        i.each(a, function(t) {
            var e = t.maxWidth, n = t.minWidth;
            if (t.width) {
                i = t.width;
                e && (i = Math.min(i, e));
                n && (i = Math.max(i, n));
                t.width = i;
                c -= i + l * i;
                u--;
            } else {
                var i = A;
                e && e < i && (i = Math.min(e, c));
                n && n > i && (i = n);
                i !== A && (t.width = i, c -= i + l * i, u--);
            }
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
                bandWidth: o,
                offset: f,
                width: t.width
            };
            f += t.width * (1 + l);
        });
    }), n;
}
function f(t, e, n) {
    if (t && e) {
        var i = t[u(e)];
        return null != i && null != n && (i = i[c(n)]), i;
    }
}
var p = {
    seriesType: "bar",
    plan: o(),
    reset: function(t) {
        if (g(t) && v(t)) {
            var e = t.getData(), n = t.coordinateSystem, i = n.grid.getRect(), r = n.getBaseAxis(), a = n.getOtherAxis(r), o = e.mapDimension(a.dim), s = e.mapDimension(r.dim), c = a.isHorizontal(), u = c ? 0 : 1, A = f(h([
                t
            ]), r, t).width;
            return A > .5 || (A = .5), {
                progress: function(t, e) {
                    var h, d = t.count, f = new l(2 * d), p = new l(2 * d), g = new l(d), v = [], y = [], w = 0, b = 0;
                    for(; null != (h = t.next());)y[u] = e.get(o, h), y[1 - u] = e.get(s, h), v = n.dataToPoint(y, null, v), p[w] = c ? i.x + i.width : v[0], f[w++] = v[0], p[w] = c ? v[1] : i.y + i.height, f[w++] = v[1], g[b++] = h;
                    e.setLayout({
                        largePoints: f,
                        largeDataIndices: g,
                        largeBackgroundPoints: p,
                        barWidth: A,
                        valueAxisStart: m(r, a, !1),
                        backgroundStart: c ? i.x : i.y,
                        valueAxisHorizontal: c
                    });
                }
            };
        }
    }
};
function g(t) {
    return t.coordinateSystem && "cartesian2d" === t.coordinateSystem.type;
}
function v(t) {
    return t.pipelineContext && t.pipelineContext.large;
}
function m(t, e, n) {
    return e.toGlobalCoord(e.dataToCoord("log" === e.type ? 1 : 0));
}
export const getLayoutOnAxis = function(t) {
    var e = [], n = t.axis, r = "axis0";
    if ("category" === n.type) {
        for(var a = n.getBandWidth(), o = 0; o < t.count; o++)e.push(i.defaults({
            bandWidth: a,
            axisKey: r,
            stackId: s + o
        }, t));
        var l = d(e), c = [];
        for(o = 0; o < t.count; o++){
            var u = l[r][s + o];
            u.offsetCenter = u.offset + u.width / 2;
            c.push(u);
        }
        return c;
    }
};
export const prepareLayoutBarSeries = A;
export const makeColumnLayout = h;
export const retrieveColumnLayout = f;
export const layout = function(t, e) {
    var n = A(t, e), r = h(n), o = {}, s = {};
    i.each(n, function(t) {
        var e = t.getData(), n = t.coordinateSystem, i = n.getBaseAxis(), l = c(t), A = r[u(i)][l], h = A.offset, d = A.width, f = n.getOtherAxis(i), p = t.get("barMinHeight") || 0;
        o[l] = o[l] || [];
        s[l] = s[l] || [];
        e.setLayout({
            bandWidth: A.bandWidth,
            offset: h,
            size: d
        });
        for(var g = e.mapDimension(f.dim), v = e.mapDimension(i.dim), y = a(e, g), w = f.isHorizontal(), b = m(i, f, y), x = 0, B = e.count(); x < B; x++){
            var C, _, S, k, I, L = e.get(g, x), M = e.get(v, x), T = L >= 0 ? "p" : "n", D = b;
            if (y && (o[l][M] || (o[l][M] = {
                p: b,
                n: b
            }), D = o[l][M][T]), w) C = D, _ = (I = n.dataToPoint([
                L,
                M
            ]))[1] + h, S = I[0] - b, k = d, Math.abs(S) < p && (S = (S < 0 ? -1 : 1) * p), isNaN(S) || y && (o[l][M][T] += S);
            else C = (I = n.dataToPoint([
                M,
                L
            ]))[0] + h, _ = D, S = d, k = I[1] - b, Math.abs(k) < p && (k = (k <= 0 ? -1 : 1) * p), isNaN(k) || y && (o[l][M][T] += k);
            e.setItemLayout(x, {
                x: C,
                y: _,
                width: S,
                height: k
            });
        }
    }, this);
};
export const largeLayout = p;
