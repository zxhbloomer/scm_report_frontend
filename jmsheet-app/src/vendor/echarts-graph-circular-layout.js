import * as i from "./zrender-vector2.js";
import { getSymbolSize as a, getNodeGlobalScale as o } from "./echarts-graph-symbol-metrics.js";
import * as s from "./zrender-util.js";
import { getCurvenessForEdge as l } from "./echarts-graph-curveness.js";
var c = Math.PI, u = [];
var A = {
    value: function(t, e, n, i, r, a, o, s) {
        var l = 0, c = i.getSum("value"), u = 2 * Math.PI / (c || s);
        n.eachNode(function(t) {
            var e = t.getValue("value"), n = u * (c ? e : 1) / 2;
            l += n;
            t.setLayout([
                r * Math.cos(l) + a,
                r * Math.sin(l) + o
            ]);
            l += n;
        });
    },
    symbolSize: function(t, e, n, i, r, s, l, A) {
        var h = 0;
        u.length = A;
        var d = o(t);
        n.eachNode(function(t) {
            var e = a(t);
            isNaN(e) && (e = 2);
            e < 0 && (e = 0);
            e *= d;
            var n = Math.asin(e / 2 / r);
            isNaN(n) && (n = c / 2);
            u[t.dataIndex] = n;
            h += 2 * n;
        });
        var f = (2 * c - h) / A / 2, p = 0;
        n.eachNode(function(t) {
            var e = f + u[t.dataIndex];
            p += e;
            t.setLayout([
                r * Math.cos(p) + s,
                r * Math.sin(p) + l
            ]);
            p += e;
        });
    }
};
export const circularLayout = function(t, e) {
    var n = t.coordinateSystem;
    if (!n || "view" === n.type) {
        var r = n.getBoundingRect(), a = t.getData(), o = a.graph, c = r.width / 2 + r.x, u = r.height / 2 + r.y, h = Math.min(r.width, r.height) / 2, d = a.count();
        a.setLayout({
            cx: c,
            cy: u
        });
        d && (A[e](t, n, o, a, h, c, u, d), o.eachEdge(function(e, n) {
            var r, a = s.retrieve3(e.getModel().get("lineStyle.curveness"), l(e, t, n), 0), o = i.clone(e.node1.getLayout()), A = i.clone(e.node2.getLayout()), h = (o[0] + A[0]) / 2, d = (o[1] + A[1]) / 2;
            +a && (r = [
                c * (a *= 3) + h * (1 - a),
                u * a + d * (1 - a)
            ]);
            e.setLayout([
                o,
                A,
                r
            ]);
        }));
    }
};
