import * as __m3 from './zrender-util.js';
import * as __m486 from './zrender-path-from-string.js';
import * as __m115 from './zrender-color-util.js';
import * as __m90 from './zrender-matrix2.js';
import * as __m65 from './zrender-vector2.js';
import __m72 from './zrender-path.js';
import __m282 from './zrender-transformable.js';
import __m196 from './zrender-image.js';
import __m172 from './zrender-group.js';
import __m173 from './zrender-text.js';
import __m491 from './zrender-circle.js';
import __m1025 from './zrender-shape-sector.js';
import __m1026 from './zrender-shape-ring.js';
import __m493 from './zrender-shape-polygon.js';
import __m495 from './zrender-shape-polyline.js';
import __m353 from './zrender-shape-rect.js';
import __m496 from './zrender-shape-line.js';
import __m1029 from './zrender-shape-bezier-curve.js';
import __m1030 from './zrender-shape-arc.js';
import __m1031 from './zrender-compound-path.js';
import __m355 from './zrender-linear-gradient.js';
import __m1032 from './zrender-radial-gradient.js';
import __m66 from './zrender-bounding-rect.js';
import __m356 from './zrender-incremental-displayable.js';
import * as __m354 from './zrender-subpixel-optimize.js';

// ECharts graphic helpers: shape registry, path construction, styles, transforms and clipping.
var i = __m3, r = __m486, a = __m115, o = __m90, s = __m65, l = __m72, c = __m282, u = __m196;
const __exp_Image = u;
var A = __m172;
const __exp_Group = A;
var h = __m173;
const __exp_Text = h;
var d = __m491;
const __exp_Circle = d;
var f = __m1025;
const __exp_Sector = f;
var p = __m1026;
const __exp_Ring = p;
var g = __m493;
const __exp_Polygon = g;
var v = __m495;
const __exp_Polyline = v;
var m = __m353;
const __exp_Rect = m;
var y = __m496;
const __exp_Line = y;
var w = __m1029;
const __exp_BezierCurve = w;
var b = __m1030;
const __exp_Arc = b;
var x = __m1031;
const __exp_CompoundPath = x;
var B = __m355;
const __exp_LinearGradient = B;
var C = __m1032;
const __exp_RadialGradient = C;
var _ = __m66;
const __exp_BoundingRect = _;
var S = __m356;
const __exp_IncrementalDisplayable = S;
var k = __m354, I = Math.max, L = Math.min, M = {}, T = 1, D = "emphasis", F = "normal", E = 1, O = {}, P = {};
function N(t, e) {
    P[t] = e;
}
function U(t, e, n, i) {
    var a = r.createFromString(t, e);
    return n && ("center" === i && (n = Q(n, a.getBoundingRect())), H(a, n)), a;
}
function Q(t, e) {
    var n, i = e.width / e.height, r = t.height * i;
    return n = r <= t.width ? t.height : (r = t.width) / i, {
        x: t.x + t.width / 2 - r / 2,
        y: t.y + t.height / 2 - n / 2,
        width: r,
        height: n
    };
}
var R = r.mergePath;
function H(t, e) {
    if (t.applyTransform) {
        var n = t.getBoundingRect().calculateTransform(e);
        t.applyTransform(n);
    }
}
var j = k.subPixelOptimize;
function z(t) {
    return null != t && "none" !== t;
}
var V = i.createHashMap(), G = 0;
function W(t) {
    var e = t.__hoverStl;
    if (e && !t.__highlighted) {
        var n = t.__zr, i = t.useHoverLayer && n && "canvas" === n.painter.type;
        if (t.__highlighted = i ? "layer" : "plain", !(t.isGroup || !n && t.useHoverLayer)) {
            var r = t, a = t.style;
            i && (a = (r = n.addHover(t)).style);
            lt(a);
            i || function(t) {
                if (t.__hoverStlDirty) {
                    t.__hoverStlDirty = !1;
                    var e = t.__hoverStl;
                    if (e) {
                        var n = t.__cachedNormalStl = {};
                        t.__cachedNormalZ2 = t.z2;
                        var i = t.style;
                        for(var r in e)null != e[r] && (n[r] = i[r]);
                        n.fill = i.fill;
                        n.stroke = i.stroke;
                    } else t.__cachedNormalStl = t.__cachedNormalZ2 = null;
                }
            }(r);
            a.extendFrom(e);
            K(a, e, "fill");
            K(a, e, "stroke");
            st(a);
            i || (t.dirty(!1), t.z2 += T);
        }
    }
}
function K(t, e, n) {
    !z(e[n]) && z(t[n]) && (t[n] = function(t) {
        if ("string" != typeof t) return t;
        var e = V.get(t);
        return e || (e = a.lift(t, -.1), G < 1e4 && (V.set(t, e), G++)), e;
    }(t[n]));
}
function q(t) {
    var e = t.__highlighted;
    if (e && (t.__highlighted = !1, !t.isGroup)) if ("layer" === e) t.__zr && t.__zr.removeHover(t);
    else {
        var n = t.style, i = t.__cachedNormalStl;
        i && (lt(n), t.setStyle(i), st(n));
        var r = t.__cachedNormalZ2;
        null != r && t.z2 - r === T && (t.z2 = r);
    }
}
function X(t, e, n) {
    var i, r = F, a = F;
    t.__highlighted && (r = D, i = !0);
    e(t, n);
    t.__highlighted && (a = D, i = !0);
    t.isGroup && t.traverse(function(t) {
        !t.isGroup && e(t, n);
    });
    i && t.__highDownOnUpdate && t.__highDownOnUpdate(r, a);
}
function Y(t, e) {
    e = t.__hoverStl = !1 !== e && (t.hoverStyle || e || {});
    t.__hoverStlDirty = !0;
    t.__highlighted && (t.__cachedNormalStl = null, q(t), W(t));
}
function J(t) {
    !et(this, t) && !this.__highByOuter && X(this, W);
}
function Z(t) {
    !et(this, t) && !this.__highByOuter && X(this, q);
}
function $(t) {
    this.__highByOuter |= 1 << (t || 0);
    X(this, W);
}
function tt(t) {
    !(this.__highByOuter &= ~(1 << (t || 0))) && X(this, q);
}
function et(t, e) {
    return t.__highDownSilentOnTouch && e.zrByTouch;
}
function nt(t, e) {
    var n = !1 === e;
    if (t.__highDownSilentOnTouch = t.highDownSilentOnTouch, t.__highDownOnUpdate = t.highDownOnUpdate, !n || t.__highDownDispatcher) {
        var i = n ? "off" : "on";
        t[i]("mouseover", J)[i]("mouseout", Z);
        t[i]("emphasis", $)[i]("normal", tt);
        t.__highByOuter = t.__highByOuter || 0;
        t.__highDownDispatcher = !n;
    }
}
function it(t, e, n, r, a) {
    return rt(t, e, r, a), n && i.extend(t, n), t;
}
function rt(t, e, n, r) {
    if ((n = n || M).isRectText) {
        var a;
        n.getTextPosition ? a = n.getTextPosition(e, r) : "outside" === (a = e.getShallow("position") || (r ? null : "inside")) && (a = "top");
        t.textPosition = a;
        t.textOffset = e.getShallow("offset");
        var o = e.getShallow("rotate");
        null != o && (o *= Math.PI / 180);
        t.textRotation = o;
        t.textDistance = i.retrieve2(e.getShallow("distance"), r ? null : 5);
    }
    var s, l = e.ecModel, c = l && l.option.textStyle, u = function(t) {
        var e;
        for(; t && t !== t.ecModel;){
            var n = (t.option || M).rich;
            if (n) for(var i in e = e || {}, n)n.hasOwnProperty(i) && (e[i] = 1);
            t = t.parentModel;
        }
        return e;
    }(e);
    if (u) {
        for(var A in s = {}, u)if (u.hasOwnProperty(A)) {
            var h = e.getModel([
                "rich",
                A
            ]);
            at(s[A] = {}, h, c, n, r);
        }
    }
    return t.rich = s, at(t, e, c, n, r, !0), n.forceRich && !n.textStyle && (n.textStyle = {}), t;
}
function at(t, e, n, r, a, o) {
    n = !a && n || M;
    t.textFill = ot(e.getShallow("color"), r) || n.color;
    t.textStroke = ot(e.getShallow("textBorderColor"), r) || n.textBorderColor;
    t.textStrokeWidth = i.retrieve2(e.getShallow("textBorderWidth"), n.textBorderWidth);
    a || (o && (t.insideRollbackOpt = r, st(t)), null == t.textFill && (t.textFill = r.autoColor));
    t.fontStyle = e.getShallow("fontStyle") || n.fontStyle;
    t.fontWeight = e.getShallow("fontWeight") || n.fontWeight;
    t.fontSize = e.getShallow("fontSize") || n.fontSize;
    t.fontFamily = e.getShallow("fontFamily") || n.fontFamily;
    t.textAlign = e.getShallow("align");
    t.textVerticalAlign = e.getShallow("verticalAlign") || e.getShallow("baseline");
    t.textLineHeight = e.getShallow("lineHeight");
    t.textWidth = e.getShallow("width");
    t.textHeight = e.getShallow("height");
    t.textTag = e.getShallow("tag");
    o && r.disableBox || (t.textBackgroundColor = ot(e.getShallow("backgroundColor"), r), t.textPadding = e.getShallow("padding"), t.textBorderColor = ot(e.getShallow("borderColor"), r), t.textBorderWidth = e.getShallow("borderWidth"), t.textBorderRadius = e.getShallow("borderRadius"), t.textBoxShadowColor = e.getShallow("shadowColor"), t.textBoxShadowBlur = e.getShallow("shadowBlur"), t.textBoxShadowOffsetX = e.getShallow("shadowOffsetX"), t.textBoxShadowOffsetY = e.getShallow("shadowOffsetY"));
    t.textShadowColor = e.getShallow("textShadowColor") || n.textShadowColor;
    t.textShadowBlur = e.getShallow("textShadowBlur") || n.textShadowBlur;
    t.textShadowOffsetX = e.getShallow("textShadowOffsetX") || n.textShadowOffsetX;
    t.textShadowOffsetY = e.getShallow("textShadowOffsetY") || n.textShadowOffsetY;
}
function ot(t, e) {
    return "auto" !== t ? t : e && e.autoColor ? e.autoColor : null;
}
function st(t) {
    var e, n = t.textPosition, i = t.insideRollbackOpt;
    if (i && null == t.textFill) {
        var r = i.autoColor, a = i.isRectText, o = i.useInsideStyle, s = !1 !== o && (!0 === o || a && n && "string" == typeof n && n.indexOf("inside") >= 0), l = !s && null != r;
        (s || l) && (e = {
            textFill: t.textFill,
            textStroke: t.textStroke,
            textStrokeWidth: t.textStrokeWidth
        });
        s && (t.textFill = "#fff", null == t.textStroke && (t.textStroke = r, null == t.textStrokeWidth && (t.textStrokeWidth = 2)));
        l && (t.textFill = r);
    }
    t.insideRollback = e;
}
function lt(t) {
    var e = t.insideRollback;
    e && (t.textFill = e.textFill, t.textStroke = e.textStroke, t.textStrokeWidth = e.textStrokeWidth, t.insideRollback = null);
}
function ct(t, e, n, i, r, a) {
    if ("function" == typeof r && (a = r, r = null), i && i.isAnimationEnabled()) {
        var o = t ? "Update" : "", s = i.getShallow("animationDuration" + o), l = i.getShallow("animationEasing" + o), c = i.getShallow("animationDelay" + o);
        "function" == typeof c && (c = c(r, i.getAnimationDelayParams ? i.getAnimationDelayParams(e, r) : null));
        "function" == typeof s && (s = s(r));
        s > 0 ? e.animateTo(n, s, c || 0, l, a, !!a) : (e.stopAnimation(), e.attr(n), a && a());
    } else e.stopAnimation(), e.attr(n), a && a();
}
function ut(t, e, n, i, r) {
    ct(!0, t, e, n, i, r);
}
function At(t, e, n) {
    return e && !i.isArrayLike(e) && (e = c.getLocalTransform(e)), n && (e = o.invert([], e)), s.applyTransform([], t, e);
}
function ht(t, e, n, i, r, a, o, s) {
    var l, c = n - t, u = i - e, A = o - r, h = s - a, d = dt(A, h, c, u);
    if ((l = d) <= 1e-6 && l >= -1e-6) return !1;
    var f = t - r, p = e - a, g = dt(f, p, c, u) / d;
    if (g < 0 || g > 1) return !1;
    var v = dt(f, p, A, h) / d;
    return !(v < 0 || v > 1);
}
function dt(t, e, n, i) {
    return t * i - n * e;
}
N("circle", d);
N("sector", f);
N("ring", p);
N("polygon", g);
N("polyline", v);
N("rect", m);
N("line", y);
N("bezierCurve", w);
N("arc", b);
const __exp_Z2_EMPHASIS_LIFT = T;
const __exp_CACHED_LABEL_STYLE_PROPERTIES = {
    color: "textFill",
    textBorderColor: "textStroke",
    textBorderWidth: "textStrokeWidth"
};
const __exp_extendShape = function(t) {
    return l.extend(t);
};
const __exp_extendPath = function(t, e) {
    return r.extendFromString(t, e);
};
const __exp_registerShape = N;
const __exp_getShapeClass = function(t) {
    if (P.hasOwnProperty(t)) return P[t];
};
const __exp_makePath = U;
const __exp_makeImage = function(t, e, n) {
    var i = new u({
        style: {
            image: t,
            x: e.x,
            y: e.y,
            width: e.width,
            height: e.height
        },
        onload: function(t) {
            if ("center" === n) {
                var r = {
                    width: t.width,
                    height: t.height
                };
                i.setStyle(Q(e, r));
            }
        }
    });
    return i;
};
const __exp_mergePath = R;
const __exp_resizePath = H;
const __exp_subPixelOptimizeLine = function(t) {
    return k.subPixelOptimizeLine(t.shape, t.shape, t.style), t;
};
const __exp_subPixelOptimizeRect = function(t) {
    return k.subPixelOptimizeRect(t.shape, t.shape, t.style), t;
};
const __exp_subPixelOptimize = j;
const __exp_setElementHoverStyle = Y;
const __exp_setHoverStyle = function(t, e) {
    nt(t, !0);
    X(t, Y, e);
};
const __exp_setAsHighDownDispatcher = nt;
const __exp_isHighDownDispatcher = function(t) {
    return !(!t || !t.__highDownDispatcher);
};
const __exp_getHighlightDigit = function(t) {
    var e = O[t];
    return null == e && E <= 32 && (e = O[t] = E++), e;
};
const __exp_setLabelStyle = function(t, e, n, r, a, o, s) {
    var l, c = (a = a || M).labelFetcher, u = a.labelDataIndex, A = a.labelDimIndex, h = a.labelProp, d = n.getShallow("show"), f = r.getShallow("show");
    (d || f) && (c && (l = c.getFormattedLabel(u, "normal", null, A, h)), null == l && (l = i.isFunction(a.defaultText) ? a.defaultText(u, a) : a.defaultText));
    var p = d ? l : null, g = f ? i.retrieve2(c ? c.getFormattedLabel(u, "emphasis", null, A, h) : null, l) : null;
    null == p && null == g || (it(t, n, o, a), it(e, r, s, a, !0));
    t.text = p;
    e.text = g;
};
const __exp_modifyLabelStyle = function(t, e, n) {
    var r = t.style;
    e && (lt(r), t.setStyle(e), st(r));
    r = t.__hoverStl;
    n && r && (lt(r), i.extend(r, n), st(r));
};
const __exp_setTextStyle = it;
const __exp_setText = function(t, e, n) {
    var i, r = {
        isRectText: !0
    };
    !1 === n ? i = !0 : r.autoColor = n;
    rt(t, e, r, i);
};
const __exp_getFont = function(t, e) {
    var n = e && e.getModel("textStyle");
    return i.trim([
        t.fontStyle || n && n.getShallow("fontStyle") || "",
        t.fontWeight || n && n.getShallow("fontWeight") || "",
        (t.fontSize || n && n.getShallow("fontSize") || 12) + "px",
        t.fontFamily || n && n.getShallow("fontFamily") || "sans-serif"
    ].join(" "));
};
const __exp_updateProps = ut;
const __exp_initProps = function(t, e, n, i, r) {
    ct(!1, t, e, n, i, r);
};
const __exp_getTransform = function(t, e) {
    for(var n = o.identity([]); t && t !== e;)o.mul(n, t.getLocalTransform(), n), t = t.parent;
    return n;
};
const __exp_applyTransform = At;
const __exp_transformDirection = function(t, e, n) {
    var i = 0 === e[4] || 0 === e[5] || 0 === e[0] ? 1 : Math.abs(2 * e[4] / e[0]), r = 0 === e[4] || 0 === e[5] || 0 === e[2] ? 1 : Math.abs(2 * e[4] / e[2]), a = [
        "left" === t ? -i : "right" === t ? i : 0,
        "top" === t ? -r : "bottom" === t ? r : 0
    ];
    return a = At(a, e, n), Math.abs(a[0]) > Math.abs(a[1]) ? a[0] > 0 ? "right" : "left" : a[1] > 0 ? "bottom" : "top";
};
const __exp_groupTransition = function(t, e, n, r) {
    if (t && e) {
        var a, o = (a = {}, t.traverse(function(t) {
            !t.isGroup && t.anid && (a[t.anid] = t);
        }), a);
        e.traverse(function(t) {
            if (!t.isGroup && t.anid) {
                var e = o[t.anid];
                if (e) {
                    var i = l(t);
                    t.attr(l(e));
                    ut(t, i, n, t.dataIndex);
                }
            }
        });
    }
    function l(t) {
        var e = {
            position: s.clone(t.position),
            rotation: t.rotation
        };
        return t.shape && (e.shape = i.extend({}, t.shape)), e;
    }
};
const __exp_clipPointsByRect = function(t, e) {
    return i.map(t, function(t) {
        var n = t[0];
        n = I(n, e.x);
        n = L(n, e.x + e.width);
        var i = t[1];
        return i = I(i, e.y), [
            n,
            i = L(i, e.y + e.height)
        ];
    });
};
const __exp_clipRectByRect = function(t, e) {
    var n = I(t.x, e.x), i = L(t.x + t.width, e.x + e.width), r = I(t.y, e.y), a = L(t.y + t.height, e.y + e.height);
    if (i >= n && a >= r) return {
        x: n,
        y: r,
        width: i - n,
        height: a - r
    };
};
const __exp_createIcon = function(t, e, n) {
    var r = (e = i.extend({
        rectHover: !0
    }, e)).style = {
        strokeNoScale: !0
    };
    if (n = n || {
        x: -1,
        y: -1,
        width: 2,
        height: 2
    }, t) return 0 === t.indexOf("image://") ? (r.image = t.slice(8), i.defaults(r, n), new u(e)) : U(t.replace("path://", ""), e, n, "center");
};
const __exp_linePolygonIntersect = function(t, e, n, i, r) {
    for(var a = 0, o = r[r.length - 1]; a < r.length; a++){
        var s = r[a];
        if (ht(t, e, n, i, s[0], s[1], o[0], o[1])) return !0;
        o = s;
    }
};
const __exp_lineLineIntersect = ht;
export { __exp_Image as Image, __exp_Group as Group, __exp_Text as Text, __exp_Circle as Circle, __exp_Sector as Sector, __exp_Ring as Ring, __exp_Polygon as Polygon, __exp_Polyline as Polyline, __exp_Rect as Rect, __exp_Line as Line, __exp_BezierCurve as BezierCurve, __exp_Arc as Arc, __exp_CompoundPath as CompoundPath, __exp_LinearGradient as LinearGradient, __exp_RadialGradient as RadialGradient, __exp_BoundingRect as BoundingRect, __exp_IncrementalDisplayable as IncrementalDisplayable, __exp_Z2_EMPHASIS_LIFT as Z2_EMPHASIS_LIFT, __exp_CACHED_LABEL_STYLE_PROPERTIES as CACHED_LABEL_STYLE_PROPERTIES, __exp_extendShape as extendShape, __exp_extendPath as extendPath, __exp_registerShape as registerShape, __exp_getShapeClass as getShapeClass, __exp_makePath as makePath, __exp_makeImage as makeImage, __exp_mergePath as mergePath, __exp_resizePath as resizePath, __exp_subPixelOptimizeLine as subPixelOptimizeLine, __exp_subPixelOptimizeRect as subPixelOptimizeRect, __exp_subPixelOptimize as subPixelOptimize, __exp_setElementHoverStyle as setElementHoverStyle, __exp_setHoverStyle as setHoverStyle, __exp_setAsHighDownDispatcher as setAsHighDownDispatcher, __exp_isHighDownDispatcher as isHighDownDispatcher, __exp_getHighlightDigit as getHighlightDigit, __exp_setLabelStyle as setLabelStyle, __exp_modifyLabelStyle as modifyLabelStyle, __exp_setTextStyle as setTextStyle, __exp_setText as setText, __exp_getFont as getFont, __exp_updateProps as updateProps, __exp_initProps as initProps, __exp_getTransform as getTransform, __exp_applyTransform as applyTransform, __exp_transformDirection as transformDirection, __exp_groupTransition as groupTransition, __exp_clipPointsByRect as clipPointsByRect, __exp_clipRectByRect as clipRectByRect, __exp_createIcon as createIcon, __exp_linePolygonIntersect as linePolygonIntersect, __exp_lineLineIntersect as lineLineIntersect };
