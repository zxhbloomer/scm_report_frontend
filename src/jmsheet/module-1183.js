var i = require("./module-23.js"), r = require("./module-3.js"), a = require("./module-32.js"), o = require("./module-105.js").createSymbol, s = require("./module-38.js"), l = s.parsePercent, c = s.isNumeric, u = require("./module-517.js").setLabel, A = [
    "itemStyle",
    "borderWidth"
], h = [
    {
        xy: "x",
        wh: "width",
        index: 0,
        posDesc: [
            "left",
            "right"
        ]
    },
    {
        xy: "y",
        wh: "height",
        index: 1,
        posDesc: [
            "top",
            "bottom"
        ]
    }
], d = new a.Circle;
function f(t, e, n, i) {
    var a = t.getItemLayout(e), o = n.get("symbolRepeat"), s = n.get("symbolClip"), u = n.get("symbolPosition") || "start", h = (n.get("symbolRotate") || 0) * Math.PI / 180 || 0, f = n.get("symbolPatternSize") || 2, g = n.isAnimationEnabled(), v = {
        dataIndex: e,
        layout: a,
        itemModel: n,
        symbolType: t.getItemVisual(e, "symbol") || "circle",
        color: t.getItemVisual(e, "color"),
        symbolClip: s,
        symbolRepeat: o,
        symbolRepeatDirection: n.get("symbolRepeatDirection"),
        symbolPatternSize: f,
        rotation: h,
        animationModel: g ? n : null,
        hoverAnimation: g && n.get("hoverAnimation"),
        z2: n.getShallow("z", !0) || 0
    };
    !function(t, e, n, i, a) {
        var o, s = i.valueDim, l = t.get("symbolBoundingData"), c = i.coordSys.getOtherAxis(i.coordSys.getBaseAxis()), u = c.toGlobalCoord(c.dataToCoord(0)), A = 1 - +(n[s.wh] <= 0);
        if (r.isArray(l)) {
            var h = [
                p(c, l[0]) - u,
                p(c, l[1]) - u
            ];
            h[1] < h[0] && h.reverse();
            o = h[A];
        } else o = null != l ? p(c, l) - u : e ? i.coordSysExtent[s.index][A] - u : n[s.wh];
        a.boundingLength = o;
        e && (a.repeatCutLength = n[s.wh]);
        a.pxSign = o > 0 ? 1 : o < 0 ? -1 : 0;
    }(n, o, a, i, v);
    (function(t, e, n, i, a, o, s, c, u, A) {
        var h = u.valueDim, d = u.categoryDim, f = Math.abs(n[d.wh]), p = t.getItemVisual(e, "symbolSize");
        r.isArray(p) ? p = p.slice() : (null == p && (p = "100%"), p = [
            p,
            p
        ]);
        p[d.index] = l(p[d.index], f);
        p[h.index] = l(p[h.index], i ? f : Math.abs(o));
        A.symbolSize = p;
        var g = A.symbolScale = [
            p[0] / c,
            p[1] / c
        ];
        g[h.index] *= (u.isHorizontal ? -1 : 1) * s;
    })(t, e, a, o, 0, v.boundingLength, v.pxSign, f, i, v);
    (function(t, e, n, i, r) {
        var a = t.get(A) || 0;
        a && (d.attr({
            scale: e.slice(),
            rotation: n
        }), d.updateTransform(), a /= d.getLineScale(), a *= e[i.valueDim.index]);
        r.valueLineWidth = a;
    })(n, v.symbolScale, h, i, v);
    var m = v.symbolSize, y = n.get("symbolOffset");
    return r.isArray(y) && (y = [
        l(y[0], m[0]),
        l(y[1], m[1])
    ]), function(t, e, n, i, a, o, s, u, A, h, d, f) {
        var p = d.categoryDim, g = d.valueDim, v = f.pxSign, m = Math.max(e[g.index] + u, 0), y = m;
        if (i) {
            var w = Math.abs(A), b = r.retrieve(t.get("symbolMargin"), "15%") + "", x = !1;
            b.lastIndexOf("!") === b.length - 1 && (x = !0, b = b.slice(0, b.length - 1));
            b = l(b, e[g.index]);
            var B = Math.max(m + 2 * b, 0), C = x ? 0 : 2 * b, _ = c(i), S = _ ? i : T((w + C) / B);
            B = m + 2 * (b = (w - S * m) / 2 / (x ? S : S - 1));
            C = x ? 0 : 2 * b;
            _ || "fixed" === i || (S = h ? T((Math.abs(h) + C) / B) : 0);
            y = S * B - C;
            f.repeatTimes = S;
            f.symbolMargin = b;
        }
        var k = v * (y / 2), I = f.pathPosition = [];
        I[p.index] = n[p.wh] / 2;
        I[g.index] = "start" === s ? k : "end" === s ? A - k : A / 2;
        o && (I[0] += o[0], I[1] += o[1]);
        var L = f.bundlePosition = [];
        L[p.index] = n[p.xy];
        L[g.index] = n[g.xy];
        var M = f.barRectShape = r.extend({}, n);
        M[g.wh] = v * Math.max(Math.abs(n[g.wh]), Math.abs(I[g.index] + k));
        M[p.wh] = n[p.wh];
        var D = f.clipShape = {};
        D[p.xy] = -n[p.xy];
        D[p.wh] = d.ecSize[p.wh];
        D[g.xy] = 0;
        D[g.wh] = n[g.wh];
    }(n, m, a, o, 0, y, u, v.valueLineWidth, v.boundingLength, v.repeatCutLength, i, v), v;
}
function p(t, e) {
    return t.toGlobalCoord(t.dataToCoord(t.scale.parse(e)));
}
function g(t) {
    var e = t.symbolPatternSize, n = o(t.symbolType, -e / 2, -e / 2, e, e, t.color);
    return n.attr({
        culling: !0
    }), "image" !== n.type && n.setStyle({
        strokeNoScale: !0
    }), n;
}
function v(t, e, n, i) {
    var r = t.__pictorialBundle, a = n.symbolSize, o = n.valueLineWidth, s = n.pathPosition, l = e.valueDim, c = n.repeatTimes || 0, u = 0, A = a[e.valueDim.index] + o + 2 * n.symbolMargin;
    for(I(t, function(t) {
        t.__pictorialAnimationIndex = u;
        t.__pictorialRepeatTimes = c;
        u < c ? L(t, null, f(u), n, i) : L(t, null, {
            scale: [
                0,
                0
            ]
        }, n, i, function() {
            r.remove(t);
        });
        C(t, n);
        u++;
    }); u < c; u++){
        var h = g(n);
        h.__pictorialAnimationIndex = u;
        h.__pictorialRepeatTimes = c;
        r.add(h);
        var d = f(u);
        L(h, {
            position: d.position,
            scale: [
                0,
                0
            ]
        }, {
            scale: d.scale,
            rotation: d.rotation
        }, n, i);
        h.on("mouseover", p).on("mouseout", v);
        C(h, n);
    }
    function f(t) {
        var e = s.slice(), i = n.pxSign, r = t;
        return ("start" === n.symbolRepeatDirection ? i > 0 : i < 0) && (r = c - 1 - t), e[l.index] = A * (r - c / 2 + .5) + s[l.index], {
            position: e,
            scale: n.symbolScale.slice(),
            rotation: n.rotation
        };
    }
    function p() {
        I(t, function(t) {
            t.trigger("emphasis");
        });
    }
    function v() {
        I(t, function(t) {
            t.trigger("normal");
        });
    }
}
function m(t, e, n, i) {
    var r = t.__pictorialBundle, a = t.__pictorialMainPath;
    a ? L(a, null, {
        position: n.pathPosition.slice(),
        scale: n.symbolScale.slice(),
        rotation: n.rotation
    }, n, i) : (a = t.__pictorialMainPath = g(n), r.add(a), L(a, {
        position: n.pathPosition.slice(),
        scale: [
            0,
            0
        ],
        rotation: n.rotation
    }, {
        scale: n.symbolScale.slice()
    }, n, i), a.on("mouseover", function() {
        this.trigger("emphasis");
    }).on("mouseout", function() {
        this.trigger("normal");
    }));
    C(a, n);
}
function y(t, e, n) {
    var i = r.extend({}, e.barRectShape), o = t.__pictorialBarRect;
    o ? L(o, null, {
        shape: i
    }, e, n) : (o = t.__pictorialBarRect = new a.Rect({
        z2: 2,
        shape: i,
        silent: !0,
        style: {
            stroke: "transparent",
            fill: "transparent",
            lineWidth: 0
        }
    }), t.add(o));
}
function w(t, e, n, i) {
    if (n.symbolClip) {
        var o = t.__pictorialClipPath, s = r.extend({}, n.clipShape), l = e.valueDim, c = n.animationModel, u = n.dataIndex;
        if (o) a.updateProps(o, {
            shape: s
        }, c, u);
        else {
            s[l.wh] = 0;
            o = new a.Rect({
                shape: s
            });
            t.__pictorialBundle.setClipPath(o);
            t.__pictorialClipPath = o;
            var A = {};
            A[l.wh] = n.clipShape[l.wh];
            a[i ? "updateProps" : "initProps"](o, {
                shape: A
            }, c, u);
        }
    }
}
function b(t, e) {
    var n = t.getItemModel(e);
    return n.getAnimationDelayParams = x, n.isAnimationEnabled = B, n;
}
function x(t) {
    return {
        index: t.__pictorialAnimationIndex,
        count: t.__pictorialRepeatTimes
    };
}
function B() {
    return this.parentModel.isAnimationEnabled() && !!this.getShallow("animation");
}
function C(t, e) {
    t.off("emphasis").off("normal");
    var n = e.symbolScale.slice();
    e.hoverAnimation && t.on("emphasis", function() {
        this.animateTo({
            scale: [
                1.1 * n[0],
                1.1 * n[1]
            ]
        }, 400, "elasticOut");
    }).on("normal", function() {
        this.animateTo({
            scale: n.slice()
        }, 400, "elasticOut");
    });
}
function _(t, e, n, i) {
    var r = new a.Group, o = new a.Group;
    return r.add(o), r.__pictorialBundle = o, o.attr("position", n.bundlePosition.slice()), n.symbolRepeat ? v(r, e, n) : m(r, 0, n), y(r, n, i), w(r, e, n, i), r.__pictorialShapeStr = k(t, n), r.__pictorialSymbolMeta = n, r;
}
function S(t, e, n, i) {
    var o = i.__pictorialBarRect;
    o && (o.style.text = null);
    var s = [];
    I(i, function(t) {
        s.push(t);
    });
    i.__pictorialMainPath && s.push(i.__pictorialMainPath);
    i.__pictorialClipPath && (n = null);
    r.each(s, function(t) {
        a.updateProps(t, {
            scale: [
                0,
                0
            ]
        }, n, e, function() {
            i.parent && i.parent.remove(i);
        });
    });
    t.setItemGraphicEl(e, null);
}
function k(t, e) {
    return [
        t.getItemVisual(e.dataIndex, "symbol") || "none",
        !!e.symbolRepeat,
        !!e.symbolClip
    ].join(":");
}
function I(t, e, n) {
    r.each(t.__pictorialBundle.children(), function(i) {
        i !== t.__pictorialBarRect && e.call(n, i);
    });
}
function L(t, e, n, i, r, o) {
    e && t.attr(e);
    i.symbolClip && !r ? n && t.attr(n) : n && a[r ? "updateProps" : "initProps"](t, n, i.animationModel, i.dataIndex, o);
}
function M(t, e, n) {
    var i = n.color, o = n.dataIndex, s = n.itemModel, l = s.getModel("itemStyle").getItemStyle([
        "color"
    ]), c = s.getModel("emphasis.itemStyle").getItemStyle(), A = s.getShallow("cursor");
    I(t, function(t) {
        t.setColor(i);
        t.setStyle(r.defaults({
            fill: i,
            opacity: n.opacity
        }, l));
        a.setHoverStyle(t, c);
        A && (t.cursor = A);
        t.z2 = n.z2;
    });
    var h = {}, d = e.valueDim.posDesc[+(n.boundingLength > 0)], f = t.__pictorialBarRect;
    u(f.style, h, s, i, e.seriesModel, o, d);
    a.setHoverStyle(f, h);
}
function T(t) {
    var e = Math.round(t);
    return Math.abs(t - e) < 1e-4 ? e : Math.ceil(t);
}
var D = i.extendChartView({
    type: "pictorialBar",
    render: function(t, e, n) {
        var i = this.group, r = t.getData(), o = this._data, s = t.coordinateSystem, l = !!s.getBaseAxis().isHorizontal(), c = s.grid.getRect(), u = {
            ecSize: {
                width: n.getWidth(),
                height: n.getHeight()
            },
            seriesModel: t,
            coordSys: s,
            coordSysExtent: [
                [
                    c.x,
                    c.x + c.width
                ],
                [
                    c.y,
                    c.y + c.height
                ]
            ],
            isHorizontal: l,
            valueDim: h[+l],
            categoryDim: h[1 - l]
        };
        return r.diff(o).add(function(t) {
            if (r.hasValue(t)) {
                var e = b(r, t), n = f(r, t, e, u), a = _(r, u, n);
                r.setItemGraphicEl(t, a);
                i.add(a);
                M(a, u, n);
            }
        }).update(function(t, e) {
            var n = o.getItemGraphicEl(e);
            if (r.hasValue(t)) {
                var s = b(r, t), l = f(r, t, s, u), c = k(r, l);
                n && c !== n.__pictorialShapeStr && (i.remove(n), r.setItemGraphicEl(t, null), n = null);
                n ? function(t, e, n) {
                    var i = n.animationModel, r = n.dataIndex, o = t.__pictorialBundle;
                    a.updateProps(o, {
                        position: n.bundlePosition.slice()
                    }, i, r);
                    n.symbolRepeat ? v(t, e, n, !0) : m(t, e, n, !0);
                    y(t, n, !0);
                    w(t, e, n, !0);
                }(n, u, l) : n = _(r, u, l, !0);
                r.setItemGraphicEl(t, n);
                n.__pictorialSymbolMeta = l;
                i.add(n);
                M(n, u, l);
            } else i.remove(n);
        }).remove(function(t) {
            var e = o.getItemGraphicEl(t);
            e && S(o, t, e.__pictorialSymbolMeta.animationModel, e);
        }).execute(), this._data = r, this.group;
    },
    dispose: r.noop,
    remove: function(t, e) {
        var n = this.group, i = this._data;
        t.get("animation") ? i && i.eachItemGraphicEl(function(e) {
            S(i, e.dataIndex, t, e);
        }) : n.removeAll();
    }
});
module.exports = D;
