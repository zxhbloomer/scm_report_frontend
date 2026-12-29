import { createElement as i } from './zrender-create-svg-element.js';
import r from './zrender-path-proxy.js';
import a from './zrender-bounding-rect.js';
import * as o from './zrender-matrix2.js';
import * as s from './zrender-text-metrics.js';
import * as l from './zrender-text-render.js';
import c from './zrender-text.js';
var u = r.CMD, A = Array.prototype.join, h = 'none', d = Math.round, f = Math.sin, p = Math.cos, g = Math.PI, v = 2 * Math.PI, m = 180 / g, y = 1e-4;
function w(t) {
    return d(1e4 * t) / 1e4;
}
function b(t) {
    return t < y && t > -y;
}
function x(t, e) {
    e && B(t, "transform", "matrix(" + A.call(e, ",") + ")");
}
function B(t, e, n) {
    (!n || "linear" !== n.type && "radial" !== n.type) && t.setAttribute(e, n);
}
function C(t, e, n, i) {
    if (function(t, e) {
        var n = e ? t.textFill : t.fill;
        return null != n && n !== h;
    }(e, n)) {
        var r = n ? e.textFill : e.fill;
        B(t, "fill", r = "transparent" === r ? h : r);
        B(t, "fill-opacity", null != e.fillOpacity ? e.fillOpacity * e.opacity : e.opacity);
    } else B(t, "fill", h);
    if (function(t, e) {
        var n = e ? t.textStroke : t.stroke;
        return null != n && n !== h;
    }(e, n)) {
        var a = n ? e.textStroke : e.stroke;
        B(t, "stroke", a = "transparent" === a ? h : a);
        B(t, "stroke-width", (n ? e.textStrokeWidth : e.lineWidth) / (!n && e.strokeNoScale ? i.getLineScale() : 1));
        B(t, "paint-order", n ? "stroke" : "fill");
        B(t, "stroke-opacity", null != e.strokeOpacity ? e.strokeOpacity : e.opacity);
        e.lineDash ? (B(t, "stroke-dasharray", e.lineDash.join(",")), B(t, "stroke-dashoffset", d(e.lineDashOffset || 0))) : B(t, "stroke-dasharray", "");
        e.lineCap && B(t, "stroke-linecap", e.lineCap);
        e.lineJoin && B(t, "stroke-linejoin", e.lineJoin);
        e.miterLimit && B(t, "stroke-miterlimit", e.miterLimit);
    } else B(t, "stroke", h);
}
var _ = {};
_.brush = function(t) {
    var e = t.style, n = t.__svgEl;
    n || (n = i("path"), t.__svgEl = n);
    t.path || t.createPathProxy();
    var r = t.path;
    if (t.__dirtyPath) {
        r.beginPath();
        r.subPixelOptimize = !1;
        t.buildPath(r, t.shape);
        t.__dirtyPath = !1;
        var a = function(t) {
            for(var e = [], n = t.data, i = t.len(), r = 0; r < i;){
                var a = "", o = 0;
                switch(n[r++]){
                    case u.M:
                        a = "M";
                        o = 2;
                        break;
                    case u.L:
                        a = "L";
                        o = 2;
                        break;
                    case u.Q:
                        a = "Q";
                        o = 4;
                        break;
                    case u.C:
                        a = "C";
                        o = 6;
                        break;
                    case u.A:
                        var s = n[r++], l = n[r++], c = n[r++], A = n[r++], h = n[r++], y = n[r++], x = n[r++], B = n[r++], C = Math.abs(y), _ = b(C - v) || (B ? y >= v : -y >= v), S = y > 0 ? y % v : y % v + v, k = !1;
                        k = !!_ || !b(C) && S >= g == !!B;
                        var I = w(s + c * p(h)), L = w(l + A * f(h));
                        _ && (y = B ? v - 1e-4 : 1e-4 - v, k = !0, 9 === r && e.push("M", I, L));
                        var M = w(s + c * p(h + y)), T = w(l + A * f(h + y));
                        e.push("A", w(c), w(A), d(x * m), +k, +B, M, T);
                        break;
                    case u.Z:
                        a = "Z";
                        break;
                    case u.R:
                        M = w(n[r++]);
                        T = w(n[r++]);
                        var D = w(n[r++]), F = w(n[r++]);
                        e.push("M", M, T, "L", M + D, T, "L", M + D, T + F, "L", M, T + F, "L", M, T);
                }
                a && e.push(a);
                for(var E = 0; E < o; E++)e.push(w(n[r++]));
            }
            return e.join(" ");
        }(r);
        a.indexOf("NaN") < 0 && B(n, "d", a);
    }
    C(n, e, !1, t);
    x(n, t.transform);
    null != e.text ? D(t, t.getBoundingRect()) : E(t);
};
var S = {
    brush: function(t) {
        var e = t.style, n = e.image;
        n instanceof HTMLImageElement && (n = n.src);
        if (n) {
            var r = e.x || 0, a = e.y || 0, o = e.width, s = e.height, l = t.__svgEl;
            l || (l = i("image"), t.__svgEl = l);
            n !== t.__imageSrc && (!function(t, e, n) {
                t.setAttributeNS("http://www.w3.org/1999/xlink", e, n);
            }(l, "href", n), t.__imageSrc = n);
            B(l, "width", o);
            B(l, "height", s);
            B(l, "x", r);
            B(l, "y", a);
            x(l, t.transform);
            null != e.text ? D(t, t.getBoundingRect()) : E(t);
        }
    }
}, k = {}, I = new a, L = {}, M = [], T = {
    left: "start",
    right: "end",
    center: "middle",
    middle: "middle"
}, D = function(t, e) {
    var n = t.style, r = t.transform, a = t instanceof c || n.transformText;
    t.__dirty && l.normalizeTextStyle(n, !0);
    var u = n.text;
    if (null != u && (u += ""), l.needDrawText(u, n)) {
        null == u && (u = "");
        !a && r && (I.copy(e), I.applyTransform(r), e = I);
        var A = t.__textSvgEl;
        A || (A = i("text"), t.__textSvgEl = A);
        var h = A.style, d = n.font || s.DEFAULT_FONT, f = A.__computedFont;
        d !== A.__styleFont && (h.font = A.__styleFont = d, f = A.__computedFont = h.font);
        var p = n.textPadding, g = n.textLineHeight, v = t.__textCotentBlock;
        v && !t.__dirtyText || (v = t.__textCotentBlock = s.parsePlainText(u, f, p, g, n.truncate));
        var m = v.outerHeight, y = v.lineHeight;
        l.getBoxPosition(L, t, n, e);
        var w = L.baseX, b = L.baseY, B = L.textAlign || "left", _ = L.textVerticalAlign;
        !function(t, e, n, i, r, a, s) {
            o.identity(M);
            e && n && o.copy(M, n);
            var l = i.textRotation;
            if (r && l) {
                var c = i.textOrigin;
                "center" === c ? (a = r.width / 2 + r.x, s = r.height / 2 + r.y) : c && (a = c[0] + r.x, s = c[1] + r.y);
                M[4] -= a;
                M[5] -= s;
                o.rotate(M, M, l);
                M[4] += a;
                M[5] += s;
            }
            x(t, M);
        }(A, a, r, n, e, w, b);
        var S = w, k = s.adjustTextY(b, m, _);
        p && (S = function(t, e, n) {
            return "right" === e ? t - n[1] : "center" === e ? t + n[3] / 2 - n[1] / 2 : t + n[3];
        }(w, B, p), k += p[0]);
        k += y / 2;
        C(A, n, !0, t);
        var T = v.canCacheByTextString, D = t.__tspanList || (t.__tspanList = []), E = D.length;
        if (T && t.__canCacheByTextString && t.__text === u) {
            if (t.__dirtyText && E) for(var O = 0; O < E; ++O)F(D[O], B, S, k + O * y);
        } else {
            t.__text = u;
            t.__canCacheByTextString = T;
            var P = v.lines, N = P.length;
            for(O = 0; O < N; O++){
                var U = D[O], Q = P[O];
                U ? U.__zrText !== Q && (U.innerHTML = "", U.appendChild(document.createTextNode(Q))) : (U = D[O] = i("tspan"), A.appendChild(U), U.appendChild(document.createTextNode(Q)));
                F(U, B, S, k + O * y);
            }
            if (E > N) {
                for(; O < E; O++)A.removeChild(D[O]);
                D.length = N;
            }
        }
    }
};
function F(t, e, n, i) {
    B(t, "dominant-baseline", "middle");
    B(t, "text-anchor", T[e]);
    B(t, "x", n);
    B(t, "y", i);
}
function E(t) {
    t && t.__textSvgEl && (t.__textSvgEl.parentNode && t.__textSvgEl.parentNode.removeChild(t.__textSvgEl), t.__textSvgEl = null, t.__tspanList = [], t.__text = null);
}
k.drawRectText = D;
k.brush = function(t) {
    null != t.style.text ? D(t, !1) : E(t);
};
export const path = _;
export const image = S;
export const text = k;
