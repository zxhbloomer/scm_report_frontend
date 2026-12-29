import { parsePercent as i } from "./echarts-number-util.js";
import * as r from "./zrender-util.js";
var a = Math.PI / 180;
function o(t, e) {
    var n = t.children || [];
    t.children = function(t, e) {
        if ("function" == typeof e) return t.sort(e);
        var n = "asc" === e;
        return t.sort(function(t, e) {
            var i = (t.getValue() - e.getValue()) * (n ? 1 : -1);
            return 0 === i ? (t.dataIndex - e.dataIndex) * (n ? -1 : 1) : i;
        });
    }(n, e);
    n.length && r.each(t.children, function(t) {
        o(t, e);
    });
}
export default function(t, e, n, s) {
    e.eachSeriesByType(t, function(t) {
        var e = t.get("center"), s = t.get("radius");
        r.isArray(s) || (s = [
            0,
            s
        ]);
        r.isArray(e) || (e = [
            e,
            e
        ]);
        var l = n.getWidth(), c = n.getHeight(), u = Math.min(l, c), A = i(e[0], l), h = i(e[1], c), d = i(s[0], u / 2), f = i(s[1], u / 2), p = -t.get("startAngle") * a, g = t.get("minAngle") * a, v = t.getData().tree.root, m = t.getViewRoot(), y = m.depth, w = t.get("sort");
        null != w && o(m, w);
        var b = 0;
        r.each(m.children, function(t) {
            !isNaN(t.getValue()) && b++;
        });
        var x = m.getValue(), B = Math.PI / (x || b) * 2, C = m.depth > 0, _ = m.height - (C ? -1 : 1), S = (f - d) / (_ || 1), k = t.get("clockwise"), I = t.get("stillShowZeroSum"), L = k ? 1 : -1, M = function(t, e) {
            if (t) {
                var n = e;
                if (t !== v) {
                    var a = t.getValue(), o = 0 === x && I ? B : a * B;
                    o < g && (o = g);
                    n = e + L * o;
                    var s = t.depth - y - (C ? -1 : 1), l = d + S * s, c = d + S * (s + 1), f = t.getModel();
                    null != f.get("r0") && (l = i(f.get("r0"), u / 2));
                    null != f.get("r") && (c = i(f.get("r"), u / 2));
                    t.setLayout({
                        angle: o,
                        startAngle: e,
                        endAngle: n,
                        clockwise: k,
                        cx: A,
                        cy: h,
                        r0: l,
                        r: c
                    });
                }
                if (t.children && t.children.length) {
                    var p = 0;
                    r.each(t.children, function(t) {
                        p += M(t, e + p);
                    });
                }
                return n - e;
            }
        };
        if (C) {
            var T = d, D = d + S, F = 2 * Math.PI;
            v.setLayout({
                angle: F,
                startAngle: p,
                endAngle: p + F,
                clockwise: k,
                cx: A,
                cy: h,
                r0: T,
                r: D
            });
        }
        M(m, p);
    });
};
