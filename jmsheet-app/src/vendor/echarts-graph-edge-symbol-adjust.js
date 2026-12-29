import * as i from "./zrender-bezier-curve-math.js";
import * as r from "./zrender-vector2.js";
import { getSymbolSize as a } from "./echarts-graph-symbol-metrics.js";
var o = [], s = [], l = [], c = i.quadraticAt, u = r.distSquare, A = Math.abs;
function h(t, e, n) {
    for(var i, r = t[0], a = t[1], h = t[2], d = 1 / 0, f = n * n, p = .1, g = .1; g <= .9; g += .1){
        o[0] = c(r[0], a[0], h[0], g);
        o[1] = c(r[1], a[1], h[1], g);
        (y = A(u(o, e) - f)) < d && (d = y, i = g);
    }
    for(var v = 0; v < 32; v++){
        var m = i + p;
        s[0] = c(r[0], a[0], h[0], i);
        s[1] = c(r[1], a[1], h[1], i);
        l[0] = c(r[0], a[0], h[0], m);
        l[1] = c(r[1], a[1], h[1], m);
        var y = u(s, e) - f;
        if (A(y) < .01) break;
        var w = u(l, e) - f;
        p /= 2;
        y < 0 ? w >= 0 ? i += p : i -= p : w >= 0 ? i -= p : i += p;
    }
    return i;
}
export default function(t, e) {
    var n = [], o = i.quadraticSubdivide, s = [
        [],
        [],
        []
    ], l = [
        [],
        []
    ], c = [];
    e /= 2;
    t.eachEdge(function(t, i) {
        var u = t.getLayout(), A = t.getVisual("fromSymbol"), d = t.getVisual("toSymbol");
        u.__original || (u.__original = [
            r.clone(u[0]),
            r.clone(u[1])
        ], u[2] && u.__original.push(r.clone(u[2])));
        var f = u.__original;
        if (null != u[2]) {
            if (r.copy(s[0], f[0]), r.copy(s[1], f[2]), r.copy(s[2], f[1]), A && "none" !== A) {
                var p = a(t.node1), g = h(s, f[0], p * e);
                o(s[0][0], s[1][0], s[2][0], g, n);
                s[0][0] = n[3];
                s[1][0] = n[4];
                o(s[0][1], s[1][1], s[2][1], g, n);
                s[0][1] = n[3];
                s[1][1] = n[4];
            }
            if (d && "none" !== d) {
                p = a(t.node2);
                g = h(s, f[1], p * e);
                o(s[0][0], s[1][0], s[2][0], g, n);
                s[1][0] = n[1];
                s[2][0] = n[2];
                o(s[0][1], s[1][1], s[2][1], g, n);
                s[1][1] = n[1];
                s[2][1] = n[2];
            }
            r.copy(u[0], s[0]);
            r.copy(u[1], s[2]);
            r.copy(u[2], s[1]);
        } else {
            if (r.copy(l[0], f[0]), r.copy(l[1], f[1]), r.sub(c, l[1], l[0]), r.normalize(c, c), A && "none" !== A) {
                p = a(t.node1);
                r.scaleAndAdd(l[0], l[0], c, p * e);
            }
            if (d && "none" !== d) {
                p = a(t.node2);
                r.scaleAndAdd(l[1], l[1], c, -p * e);
            }
            r.copy(u[0], l[0]);
            r.copy(u[1], l[1]);
        }
    });
};
