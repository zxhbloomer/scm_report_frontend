import __m172 from './zrender-group.js';
import __m196 from './zrender-image.js';
import __m173 from './zrender-text.js';
import __m491 from './zrender-circle.js';
import __m353 from './zrender-shape-rect.js';
import __m1046 from './zrender-shape-ellipse.js';
import __m496 from './zrender-shape-line.js';
import __m72 from './zrender-path.js';
import __m493 from './zrender-shape-polygon.js';
import __m495 from './zrender-shape-polyline.js';
import __m355 from './zrender-linear-gradient.js';
import __m351 from './zrender-path-style.js';
import * as __m90 from './zrender-matrix2.js';
import * as __m486 from './zrender-path-from-string.js';
import * as __m3 from './zrender-util.js';

// SVG/XML parser and viewBox transform helpers.
var i = __m172, r = __m196, a = __m173, o = __m491, s = __m353, l = __m1046, c = __m496, u = __m72, A = __m493, h = __m495, d = __m355, f = __m351, p = __m90, g = __m486.createFromString, v = __m3, m = v.isString, y = v.extend, w = v.defaults, b = v.trim, x = v.each, B = /[\s,]+/;
function C(t) {
    m(t) && (t = (new DOMParser).parseFromString(t, "text/xml"));
    for(9 === t.nodeType && (t = t.firstChild); "svg" !== t.nodeName.toLowerCase() || 1 !== t.nodeType;)t = t.nextSibling;
    return t;
}
function _() {
    this._defs = {};
    this._root = null;
    this._isDefine = !1;
    this._isText = !1;
}
_.prototype.parse = function(t, e) {
    e = e || {};
    var n = C(t);
    if (!n) throw new Error("Illegal svg");
    var r = new i;
    this._root = r;
    var a = n.getAttribute("viewBox") || "", o = parseFloat(n.getAttribute("width") || e.width), l = parseFloat(n.getAttribute("height") || e.height);
    isNaN(o) && (o = null);
    isNaN(l) && (l = null);
    T(n, r, null, !0);
    for(var c, u, A = n.firstChild; A;)this._parseNode(A, r), A = A.nextSibling;
    if (a) {
        var h = b(a).split(B);
        h.length >= 4 && (c = {
            x: parseFloat(h[0] || 0),
            y: parseFloat(h[1] || 0),
            width: parseFloat(h[2]),
            height: parseFloat(h[3])
        });
    }
    if (c && null != o && null != l && (u = P(c, o, l), !e.ignoreViewBox)) {
        var d = r;
        (r = new i).add(d);
        d.scale = u.scale.slice();
        d.position = u.position.slice();
    }
    return e.ignoreRootClip || null == o || null == l || r.setClipPath(new s({
        shape: {
            x: 0,
            y: 0,
            width: o,
            height: l
        }
    })), {
        root: r,
        width: o,
        height: l,
        viewBoxRect: c,
        viewBoxTransform: u
    };
};
_.prototype._parseNode = function(t, e) {
    var n, i, r = t.nodeName.toLowerCase();
    if ("defs" === r ? this._isDefine = !0 : "text" === r && (this._isText = !0), this._isDefine) {
        if (i = k[r]) {
            var a = i.call(this, t), o = t.getAttribute("id");
            o && (this._defs[o] = a);
        }
    } else (i = S[r]) && (n = i.call(this, t, e), e.add(n));
    for(var s = t.firstChild; s;)1 === s.nodeType && this._parseNode(s, n), 3 === s.nodeType && this._isText && this._parseText(s, n), s = s.nextSibling;
    "defs" === r ? this._isDefine = !1 : "text" === r && (this._isText = !1);
};
_.prototype._parseText = function(t, e) {
    if (1 === t.nodeType) {
        var n = t.getAttribute("dx") || 0, i = t.getAttribute("dy") || 0;
        this._textX += parseFloat(n);
        this._textY += parseFloat(i);
    }
    var r = new a({
        style: {
            text: t.textContent,
            transformText: !0
        },
        position: [
            this._textX || 0,
            this._textY || 0
        ]
    });
    I(e, r);
    T(t, r, this._defs);
    var o = r.style.fontSize;
    o && o < 9 && (r.style.fontSize = 9, r.scale = r.scale || [
        1,
        1
    ], r.scale[0] *= o / 9, r.scale[1] *= o / 9);
    var s = r.getBoundingRect();
    return this._textX += s.width, e.add(r), r;
};
var S = {
    g: function(t, e) {
        var n = new i;
        return I(e, n), T(t, n, this._defs), n;
    },
    rect: function(t, e) {
        var n = new s;
        return I(e, n), T(t, n, this._defs), n.setShape({
            x: parseFloat(t.getAttribute("x") || 0),
            y: parseFloat(t.getAttribute("y") || 0),
            width: parseFloat(t.getAttribute("width") || 0),
            height: parseFloat(t.getAttribute("height") || 0)
        }), n;
    },
    circle: function(t, e) {
        var n = new o;
        return I(e, n), T(t, n, this._defs), n.setShape({
            cx: parseFloat(t.getAttribute("cx") || 0),
            cy: parseFloat(t.getAttribute("cy") || 0),
            r: parseFloat(t.getAttribute("r") || 0)
        }), n;
    },
    line: function(t, e) {
        var n = new c;
        return I(e, n), T(t, n, this._defs), n.setShape({
            x1: parseFloat(t.getAttribute("x1") || 0),
            y1: parseFloat(t.getAttribute("y1") || 0),
            x2: parseFloat(t.getAttribute("x2") || 0),
            y2: parseFloat(t.getAttribute("y2") || 0)
        }), n;
    },
    ellipse: function(t, e) {
        var n = new l;
        return I(e, n), T(t, n, this._defs), n.setShape({
            cx: parseFloat(t.getAttribute("cx") || 0),
            cy: parseFloat(t.getAttribute("cy") || 0),
            rx: parseFloat(t.getAttribute("rx") || 0),
            ry: parseFloat(t.getAttribute("ry") || 0)
        }), n;
    },
    polygon: function(t, e) {
        var n = t.getAttribute("points");
        n && (n = L(n));
        var i = new A({
            shape: {
                points: n || []
            }
        });
        return I(e, i), T(t, i, this._defs), i;
    },
    polyline: function(t, e) {
        var n = new u;
        I(e, n);
        T(t, n, this._defs);
        var i = t.getAttribute("points");
        return i && (i = L(i)), new h({
            shape: {
                points: i || []
            }
        });
    },
    image: function(t, e) {
        var n = new r;
        return I(e, n), T(t, n, this._defs), n.setStyle({
            image: t.getAttribute("xlink:href"),
            x: t.getAttribute("x"),
            y: t.getAttribute("y"),
            width: t.getAttribute("width"),
            height: t.getAttribute("height")
        }), n;
    },
    text: function(t, e) {
        var n = t.getAttribute("x") || 0, r = t.getAttribute("y") || 0, a = t.getAttribute("dx") || 0, o = t.getAttribute("dy") || 0;
        this._textX = parseFloat(n) + parseFloat(a);
        this._textY = parseFloat(r) + parseFloat(o);
        var s = new i;
        return I(e, s), T(t, s, this._defs), s;
    },
    tspan: function(t, e) {
        var n = t.getAttribute("x"), r = t.getAttribute("y");
        null != n && (this._textX = parseFloat(n));
        null != r && (this._textY = parseFloat(r));
        var a = t.getAttribute("dx") || 0, o = t.getAttribute("dy") || 0, s = new i;
        return I(e, s), T(t, s, this._defs), this._textX += a, this._textY += o, s;
    },
    path: function(t, e) {
        var n = t.getAttribute("d") || "", i = g(n);
        return I(e, i), T(t, i, this._defs), i;
    }
}, k = {
    lineargradient: function(t) {
        var e = parseInt(t.getAttribute("x1") || 0, 10), n = parseInt(t.getAttribute("y1") || 0, 10), i = parseInt(t.getAttribute("x2") || 10, 10), r = parseInt(t.getAttribute("y2") || 0, 10), a = new d(e, n, i, r);
        return function(t, e) {
            var n = t.firstChild;
            for(; n;){
                if (1 === n.nodeType) {
                    var i = n.getAttribute("offset");
                    i = i.indexOf("%") > 0 ? parseInt(i, 10) / 100 : i ? parseFloat(i) : 0;
                    var r = n.getAttribute("stop-color") || "#000000";
                    e.addColorStop(i, r);
                }
                n = n.nextSibling;
            }
        }(t, a), a;
    },
    radialgradient: function(t) {}
};
function I(t, e) {
    t && t.__inheritedStyle && (e.__inheritedStyle || (e.__inheritedStyle = {}), w(e.__inheritedStyle, t.__inheritedStyle));
}
function L(t) {
    for(var e = b(t).split(B), n = [], i = 0; i < e.length; i += 2){
        var r = parseFloat(e[i]), a = parseFloat(e[i + 1]);
        n.push([
            r,
            a
        ]);
    }
    return n;
}
var M = {
    fill: "fill",
    stroke: "stroke",
    "stroke-width": "lineWidth",
    opacity: "opacity",
    "fill-opacity": "fillOpacity",
    "stroke-opacity": "strokeOpacity",
    "stroke-dasharray": "lineDash",
    "stroke-dashoffset": "lineDashOffset",
    "stroke-linecap": "lineCap",
    "stroke-linejoin": "lineJoin",
    "stroke-miterlimit": "miterLimit",
    "font-family": "fontFamily",
    "font-size": "fontSize",
    "font-style": "fontStyle",
    "font-weight": "fontWeight",
    "text-align": "textAlign",
    "alignment-baseline": "textBaseline"
};
function T(t, e, n, i) {
    var r = e.__inheritedStyle || {}, a = "text" === e.type;
    if (1 === t.nodeType && (function(t, e) {
        var n = t.getAttribute("transform");
        if (n) {
            n = n.replace(/,/g, " ");
            var i = null, r = [];
            n.replace(E, function(t, e, n) {
                r.push(e, n);
            });
            for(var a = r.length - 1; a > 0; a -= 2){
                var o = r[a], s = r[a - 1];
                switch(i = i || p.create(), s){
                    case "translate":
                        o = b(o).split(B);
                        p.translate(i, i, [
                            parseFloat(o[0]),
                            parseFloat(o[1] || 0)
                        ]);
                        break;
                    case "scale":
                        o = b(o).split(B);
                        p.scale(i, i, [
                            parseFloat(o[0]),
                            parseFloat(o[1] || o[0])
                        ]);
                        break;
                    case "rotate":
                        o = b(o).split(B);
                        p.rotate(i, i, parseFloat(o[0]));
                        break;
                    case "skew":
                        o = b(o).split(B);
                        console.warn("Skew transform is not supported yet");
                        break;
                    case "matrix":
                        o = b(o).split(B);
                        i[0] = parseFloat(o[0]);
                        i[1] = parseFloat(o[1]);
                        i[2] = parseFloat(o[2]);
                        i[3] = parseFloat(o[3]);
                        i[4] = parseFloat(o[4]);
                        i[5] = parseFloat(o[5]);
                }
            }
            e.setLocalTransform(i);
        }
    }(t, e), y(r, function(t) {
        var e = t.getAttribute("style"), n = {};
        if (!e) return n;
        var i, r = {};
        O.lastIndex = 0;
        for(; null != (i = O.exec(e));)r[i[1]] = i[2];
        for(var a in M)M.hasOwnProperty(a) && null != r[a] && (n[M[a]] = r[a]);
        return n;
    }(t)), !i)) {
        for(var o in M)if (M.hasOwnProperty(o)) {
            var s = t.getAttribute(o);
            null != s && (r[M[o]] = s);
        }
    }
    var l = a ? "textFill" : "fill", c = a ? "textStroke" : "stroke";
    e.style = e.style || new f;
    var u = e.style;
    null != r.fill && u.set(l, F(r.fill, n));
    null != r.stroke && u.set(c, F(r.stroke, n));
    x([
        "lineWidth",
        "opacity",
        "fillOpacity",
        "strokeOpacity",
        "miterLimit",
        "fontSize"
    ], function(t) {
        var e = "lineWidth" === t && a ? "textStrokeWidth" : t;
        null != r[t] && u.set(e, parseFloat(r[t]));
    });
    r.textBaseline && "auto" !== r.textBaseline || (r.textBaseline = "alphabetic");
    "alphabetic" === r.textBaseline && (r.textBaseline = "bottom");
    "start" === r.textAlign && (r.textAlign = "left");
    "end" === r.textAlign && (r.textAlign = "right");
    x([
        "lineDashOffset",
        "lineCap",
        "lineJoin",
        "fontWeight",
        "fontFamily",
        "fontStyle",
        "textAlign",
        "textBaseline"
    ], function(t) {
        null != r[t] && u.set(t, r[t]);
    });
    r.lineDash && (e.style.lineDash = b(r.lineDash).split(B));
    u[c] && "none" !== u[c] && (e[c] = !0);
    e.__inheritedStyle = r;
}
var D = /url\(\s*#(.*?)\)/;
function F(t, e) {
    var n = e && t && t.match(D);
    return n ? e[b(n[1])] : t;
}
var E = /(translate|scale|rotate|skewX|skewY|matrix)\(([\-\s0-9\.e,]*)\)/g;
var O = /([^\s:;]+)\s*:\s*([^:;]+)/g;
function P(t, e, n) {
    var i = e / t.width, r = n / t.height, a = Math.min(i, r);
    return {
        scale: [
            a,
            a
        ],
        position: [
            -(t.x + t.width / 2) * a + e / 2,
            -(t.y + t.height / 2) * a + n / 2
        ]
    };
}
const __exp_parseXML = C;
const __exp_makeViewBoxTransform = P;
const __exp_parseSVG = function(t, e) {
    return (new _).parse(t, e);
};
export { __exp_parseXML as parseXML, __exp_makeViewBoxTransform as makeViewBoxTransform, __exp_parseSVG as parseSVG };
