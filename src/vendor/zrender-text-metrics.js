import i from "./zrender-bounding-rect.js";
import * as r from "./zrender-image-cache.js";
import * as a from "./zrender-util.js";
var o = a.getContext, s = a.extend, l = a.retrieve2, c = a.retrieve3, u = a.trim, A = {}, h = 0, d = 5e3, f = /\{([a-zA-Z0-9_]+)\|([^}]*)\}/g, p = "12px sans-serif", g = {};
function v(t, e) {
    var n = t + ":" + (e = e || p);
    if (A[n]) return A[n];
    for(var i = (t + "").split("\n"), r = 0, a = 0, o = i.length; a < o; a++)r = Math.max(S(i[a], e).width, r);
    return h > d && (h = 0, A = {}), h++, A[n] = r, r;
}
function m(t, e, n) {
    return "right" === n ? t -= e : "center" === n && (t -= e / 2), t;
}
function y(t, e, n) {
    return "middle" === n ? t -= e / 2 : "bottom" === n && (t -= e), t;
}
function w(t, e, n) {
    var i = e.textPosition, r = e.textDistance, a = n.x, o = n.y;
    r = r || 0;
    var s = n.height, l = n.width, c = s / 2, u = "left", A = "top";
    switch(i){
        case "left":
            a -= r;
            o += c;
            u = "right";
            A = "middle";
            break;
        case "right":
            a += r + l;
            o += c;
            A = "middle";
            break;
        case "top":
            a += l / 2;
            o -= r;
            u = "center";
            A = "bottom";
            break;
        case "bottom":
            a += l / 2;
            o += s + r;
            u = "center";
            break;
        case "inside":
            a += l / 2;
            o += c;
            u = "center";
            A = "middle";
            break;
        case "insideLeft":
            a += r;
            o += c;
            A = "middle";
            break;
        case "insideRight":
            a += l - r;
            o += c;
            u = "right";
            A = "middle";
            break;
        case "insideTop":
            a += l / 2;
            o += r;
            u = "center";
            break;
        case "insideBottom":
            a += l / 2;
            o += s - r;
            u = "center";
            A = "bottom";
            break;
        case "insideTopLeft":
            a += r;
            o += r;
            break;
        case "insideTopRight":
            a += l - r;
            o += r;
            u = "right";
            break;
        case "insideBottomLeft":
            a += r;
            o += s - r;
            A = "bottom";
            break;
        case "insideBottomRight":
            a += l - r;
            o += s - r;
            u = "right";
            A = "bottom";
    }
    return (t = t || {}).x = a, t.y = o, t.textAlign = u, t.textVerticalAlign = A, t;
}
function b(t, e, n, i, r) {
    if (!e) return "";
    var a = (t + "").split("\n");
    r = x(e, n, i, r);
    for(var o = 0, s = a.length; o < s; o++)a[o] = B(a[o], r);
    return a.join("\n");
}
function x(t, e, n, i) {
    (i = s({}, i)).font = e;
    n = l(n, "...");
    i.maxIterations = l(i.maxIterations, 2);
    var r = i.minChar = l(i.minChar, 0);
    i.cnCharWidth = v("国", e);
    var a = i.ascCharWidth = v("a", e);
    i.placeholder = l(i.placeholder, "");
    for(var o = t = Math.max(0, t - 1), c = 0; c < r && o >= a; c++)o -= a;
    var u = v(n, e);
    return u > o && (n = "", u = 0), o = t - u, i.ellipsis = n, i.ellipsisWidth = u, i.contentWidth = o, i.containerWidth = t, i;
}
function B(t, e) {
    var n = e.containerWidth, i = e.font, r = e.contentWidth;
    if (!n) return "";
    var a = v(t, i);
    if (a <= n) return t;
    for(var o = 0;; o++){
        if (a <= r || o >= e.maxIterations) {
            t += e.ellipsis;
            break;
        }
        var s = 0 === o ? C(t, r, e.ascCharWidth, e.cnCharWidth) : a > 0 ? Math.floor(t.length * r / a) : 0;
        a = v(t = t.substr(0, s), i);
    }
    return "" === t && (t = e.placeholder), t;
}
function C(t, e, n, i) {
    for(var r = 0, a = 0, o = t.length; a < o && r < e; a++){
        var s = t.charCodeAt(a);
        r += 0 <= s && s <= 127 ? n : i;
    }
    return a;
}
function _(t) {
    return v("国", t);
}
function S(t, e) {
    return g.measureText(t, e);
}
function k(t, e, n, i, r) {
    null != t && (t += "");
    var a = l(i, _(e)), o = t ? t.split("\n") : [], s = o.length * a, c = s, u = !0;
    if (n && (c += n[0] + n[2]), t && r) {
        u = !1;
        var A = r.outerHeight, h = r.outerWidth;
        if (null != A && c > A) t = "", o = [];
        else if (null != h) for(var d = x(h - (n ? n[1] + n[3] : 0), e, r.ellipsis, {
            minChar: r.minChar,
            placeholder: r.placeholder
        }), f = 0, p = o.length; f < p; f++)o[f] = B(o[f], d);
    }
    return {
        lines: o,
        height: s,
        outerHeight: c,
        lineHeight: a,
        canCacheByTextString: u
    };
}
function I(t, e) {
    var n = {
        lines: [],
        width: 0,
        height: 0
    };
    if (null != t && (t += ""), !t) return n;
    for(var i, a = f.lastIndex = 0; null != (i = f.exec(t));){
        var o = i.index;
        o > a && L(n, t.substring(a, o));
        L(n, i[2], i[1]);
        a = f.lastIndex;
    }
    a < t.length && L(n, t.substring(a, t.length));
    var s = n.lines, u = 0, A = 0, h = [], d = e.textPadding, p = e.truncate, g = p && p.outerWidth, m = p && p.outerHeight;
    d && (null != g && (g -= d[1] + d[3]), null != m && (m -= d[0] + d[2]));
    for(var y = 0; y < s.length; y++){
        for(var w = s[y], x = 0, B = 0, C = 0; C < w.tokens.length; C++){
            var S = (N = w.tokens[C]).styleName && e.rich[N.styleName] || {}, k = N.textPadding = S.textPadding, I = N.font = S.font || e.font, M = N.textHeight = l(S.textHeight, _(I));
            if (k && (M += k[0] + k[2]), N.height = M, N.lineHeight = c(S.textLineHeight, e.textLineHeight, M), N.textAlign = S && S.textAlign || e.textAlign, N.textVerticalAlign = S && S.textVerticalAlign || "middle", null != m && u + N.lineHeight > m) return {
                lines: [],
                width: 0,
                height: 0
            };
            N.textWidth = v(N.text, I);
            var T = S.textWidth, D = null == T || "auto" === T;
            if ("string" == typeof T && "%" === T.charAt(T.length - 1)) N.percentWidth = T, h.push(N), T = 0;
            else {
                if (D) {
                    T = N.textWidth;
                    var F = S.textBackgroundColor, E = F && F.image;
                    E && (E = r.findExistImage(E), r.isImageReady(E) && (T = Math.max(T, E.width * M / E.height)));
                }
                var O = k ? k[1] + k[3] : 0;
                T += O;
                var P = null != g ? g - B : null;
                null != P && P < T && (!D || P < O ? (N.text = "", N.textWidth = T = 0) : (N.text = b(N.text, P - O, I, p.ellipsis, {
                    minChar: p.minChar
                }), N.textWidth = v(N.text, I), T = N.textWidth + O));
            }
            B += N.width = T;
            S && (x = Math.max(x, N.lineHeight));
        }
        w.width = B;
        w.lineHeight = x;
        u += x;
        A = Math.max(A, B);
    }
    n.outerWidth = n.width = l(e.textWidth, A);
    n.outerHeight = n.height = l(e.textHeight, u);
    d && (n.outerWidth += d[1] + d[3], n.outerHeight += d[0] + d[2]);
    for(y = 0; y < h.length; y++){
        var N, U = (N = h[y]).percentWidth;
        N.width = parseInt(U, 10) / 100 * A;
    }
    return n;
}
function L(t, e, n) {
    for(var i = "" === e, r = e.split("\n"), a = t.lines, o = 0; o < r.length; o++){
        var s = r[o], l = {
            styleName: n,
            text: s,
            isLineHolder: !s && !i
        };
        if (o) a.push({
            tokens: [
                l
            ]
        });
        else {
            var c = (a[a.length - 1] || (a[0] = {
                tokens: []
            })).tokens, u = c.length;
            1 === u && c[0].isLineHolder ? c[0] = l : (s || !u || i) && c.push(l);
        }
    }
}
g.measureText = function(t, e) {
    var n = o();
    return n.font = e || p, n.measureText(t);
};
export const DEFAULT_FONT = p;
export const $override = function(t, e) {
    g[t] = e;
};
export const getWidth = v;
export const getBoundingRect = function(t, e, n, r, a, o, s, l) {
    return s ? function(t, e, n, r, a, o, s, l) {
        var c = I(t, {
            rich: s,
            truncate: l,
            font: e,
            textAlign: n,
            textPadding: a,
            textLineHeight: o
        }), u = c.outerWidth, A = c.outerHeight, h = m(0, u, n), d = y(0, A, r);
        return new i(h, d, u, A);
    }(t, e, n, r, a, o, s, l) : function(t, e, n, r, a, o, s) {
        var l = k(t, e, a, o, s), c = v(t, e);
        a && (c += a[1] + a[3]);
        var u = l.outerHeight, A = m(0, c, n), h = y(0, u, r), d = new i(A, h, c, u);
        return d.lineHeight = l.lineHeight, d;
    }(t, e, n, r, a, o, l);
};
export const adjustTextX = m;
export const adjustTextY = y;
export const calculateTextPosition = w;
export const adjustTextPositionOnRect = function(t, e, n) {
    return w({}, {
        textPosition: t,
        textDistance: n
    }, e);
};
export const truncateText = b;
export const getLineHeight = _;
export const measureText = S;
export const parsePlainText = k;
export const parseRichText = I;
export const makeFont = function(t) {
    var e = (t.fontSize || t.fontFamily) && [
        t.fontStyle,
        t.fontWeight,
        (t.fontSize || 12) + "px",
        t.fontFamily || "sans-serif"
    ].join(" ");
    return e && u(e) || t.textFont || t.font;
};
