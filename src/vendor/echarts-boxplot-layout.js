import * as i from "./zrender-util.js";
import { parsePercent as r } from "./echarts-number-util.js";
var a = i.each;
export default function(t) {
    var e = function(t) {
        var e = [], n = [];
        return t.eachSeriesByType("boxplot", function(t) {
            var r = t.getBaseAxis(), a = i.indexOf(n, r);
            a < 0 && (a = n.length, n[a] = r, e[a] = {
                axis: r,
                seriesModels: []
            });
            e[a].seriesModels.push(t);
        }), e;
    }(t);
    a(e, function(t) {
        var e = t.seriesModels;
        e.length && (!function(t) {
            var e, n, o = t.axis, s = t.seriesModels, l = s.length, c = t.boxWidthList = [], u = t.boxOffsetList = [], A = [];
            if ("category" === o.type) n = o.getBandWidth();
            else {
                var h = 0;
                a(s, function(t) {
                    h = Math.max(h, t.getData().count());
                });
                e = o.getExtent();
                Math.abs(e[1] - e[0]);
            }
            a(s, function(t) {
                var e = t.get("boxWidth");
                i.isArray(e) || (e = [
                    e,
                    e
                ]);
                A.push([
                    r(e[0], n) || 0,
                    r(e[1], n) || 0
                ]);
            });
            var d = .8 * n - 2, f = d / l * .3, p = (d - f * (l - 1)) / l, g = p / 2 - d / 2;
            a(s, function(t, e) {
                u.push(g);
                g += f + p;
                c.push(Math.min(Math.max(p, A[e][0]), A[e][1]));
            });
        }(t), a(e, function(e, n) {
            !function(t, e, n) {
                var i = t.coordinateSystem, r = t.getData(), a = n / 2, o = "horizontal" === t.get("layout") ? 0 : 1, s = 1 - o, l = [
                    "x",
                    "y"
                ], c = r.mapDimension(l[o]), u = r.mapDimension(l[s], !0);
                if (null == c || u.length < 5) return;
                for(var A = 0; A < r.count(); A++){
                    var h = r.get(c, A), d = y(h, u[2], A), f = y(h, u[0], A), p = y(h, u[1], A), g = y(h, u[3], A), v = y(h, u[4], A), m = [];
                    w(m, p, 0);
                    w(m, g, 1);
                    m.push(f, p, v, g);
                    b(m, f);
                    b(m, v);
                    b(m, d);
                    r.setItemLayout(A, {
                        initBaseline: d[s],
                        ends: m
                    });
                }
                function y(t, n, a) {
                    var l, c = r.get(n, a), u = [];
                    return u[o] = t, u[s] = c, isNaN(t) || isNaN(c) ? l = [
                        NaN,
                        NaN
                    ] : (l = i.dataToPoint(u))[o] += e, l;
                }
                function w(t, e, n) {
                    var i = e.slice(), r = e.slice();
                    i[o] += a;
                    r[o] -= a;
                    n ? t.push(i, r) : t.push(r, i);
                }
                function b(t, e) {
                    var n = e.slice(), i = e.slice();
                    n[o] -= a;
                    i[o] += a;
                    t.push(n, i);
                }
            }(e, t.boxOffsetList[n], t.boxWidthList[n]);
        }));
    });
};
