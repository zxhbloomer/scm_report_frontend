var i = require("./module-3.js"), r = i.retrieve, a = i.defaults, o = i.extend, s = i.each, l = require("./module-62.js"), c = require("./module-32.js"), u = require("./module-75.js"), A = require("./module-38.js"), h = A.isRadianAroundZero, d = A.remRadian, f = require("./module-105.js").createSymbol, p = require("./module-90.js"), g = require("./module-65.js").applyTransform, v = require("./module-110.js").shouldShowAllLabels, m = Math.PI, y = function(t, e) {
    this.opt = e;
    this.axisModel = t;
    a(e, {
        labelOffset: 0,
        nameDirection: 1,
        tickDirection: 1,
        labelDirection: 1,
        silent: !0
    });
    this.group = new c.Group;
    var n = new c.Group({
        position: e.position.slice(),
        rotation: e.rotation
    });
    n.updateTransform();
    this._transform = n.transform;
    this._dumbGroup = n;
};
y.prototype = {
    constructor: y,
    hasBuilder: function(t) {
        return !!w[t];
    },
    add: function(t) {
        w[t].call(this);
    },
    getGroup: function() {
        return this.group;
    }
};
var w = {
    axisLine: function() {
        var t = this.opt, e = this.axisModel;
        if (e.get("axisLine.show")) {
            var n = this.axisModel.axis.getExtent(), i = this._transform, r = [
                n[0],
                0
            ], a = [
                n[1],
                0
            ];
            i && (g(r, r, i), g(a, a, i));
            var l = o({
                lineCap: "round"
            }, e.getModel("axisLine.lineStyle").getLineStyle());
            this.group.add(new c.Line({
                anid: "line",
                subPixelOptimize: !0,
                shape: {
                    x1: r[0],
                    y1: r[1],
                    x2: a[0],
                    y2: a[1]
                },
                style: l,
                strokeContainThreshold: t.strokeContainThreshold || 5,
                silent: !0,
                z2: 1
            }));
            var u = e.get("axisLine.symbol"), A = e.get("axisLine.symbolSize"), h = e.get("axisLine.symbolOffset") || 0;
            if ("number" == typeof h && (h = [
                h,
                h
            ]), null != u) {
                "string" == typeof u && (u = [
                    u,
                    u
                ]);
                "string" != typeof A && "number" != typeof A || (A = [
                    A,
                    A
                ]);
                var d = A[0], p = A[1];
                s([
                    {
                        rotate: t.rotation + Math.PI / 2,
                        offset: h[0],
                        r: 0
                    },
                    {
                        rotate: t.rotation - Math.PI / 2,
                        offset: h[1],
                        r: Math.sqrt((r[0] - a[0]) * (r[0] - a[0]) + (r[1] - a[1]) * (r[1] - a[1]))
                    }
                ], function(e, n) {
                    if ("none" !== u[n] && null != u[n]) {
                        var i = f(u[n], -d / 2, -p / 2, d, p, l.stroke, !0), a = e.r + e.offset, o = [
                            r[0] + a * Math.cos(t.rotation),
                            r[1] - a * Math.sin(t.rotation)
                        ];
                        i.attr({
                            rotation: e.rotate,
                            position: o,
                            silent: !0,
                            z2: 11
                        });
                        this.group.add(i);
                    }
                }, this);
            }
        }
    },
    axisTickLabel: function() {
        var t = this.axisModel, e = this.opt, n = function(t, e, n) {
            var i = e.axis, r = e.getModel("axisTick");
            if (!r.get("show") || i.scale.isBlank()) return;
            for(var o = r.getModel("lineStyle"), s = n.tickDirection * r.get("length"), l = k(i.getTicksCoords(), t._transform, s, a(o.getLineStyle(), {
                stroke: e.get("axisLine.lineStyle.color")
            }), "ticks"), c = 0; c < l.length; c++)t.group.add(l[c]);
            return l;
        }(this, t, e), i = function(t, e, n) {
            var i = e.axis, a = r(n.axisLabelShow, e.get("axisLabel.show"));
            if (!a || i.scale.isBlank()) return;
            var o = e.getModel("axisLabel"), l = o.get("margin"), A = i.getViewLabels(), h = (r(n.labelRotate, o.get("rotate")) || 0) * m / 180, d = x(n.rotation, h, n.labelDirection), f = e.getCategories && e.getCategories(!0), p = [], g = B(e), v = e.get("triggerEvent");
            return s(A, function(r, a) {
                var s = r.tickValue, A = r.formattedLabel, h = r.rawLabel, m = o;
                f && f[s] && f[s].textStyle && (m = new u(f[s].textStyle, o, e.ecModel));
                var y = m.getTextColor() || e.get("axisLine.lineStyle.color"), w = [
                    i.dataToCoord(s),
                    n.labelOffset + n.labelDirection * l
                ], x = new c.Text({
                    anid: "label_" + s,
                    position: w,
                    rotation: d.rotation,
                    silent: g,
                    z2: 10
                });
                c.setTextStyle(x.style, m, {
                    text: A,
                    textAlign: m.getShallow("align", !0) || d.textAlign,
                    textVerticalAlign: m.getShallow("verticalAlign", !0) || m.getShallow("baseline", !0) || d.textVerticalAlign,
                    textFill: "function" == typeof y ? y("category" === i.type ? h : "value" === i.type ? s + "" : s, a) : y
                });
                v && (x.eventData = b(e), x.eventData.targetType = "axisLabel", x.eventData.value = h);
                t._dumbGroup.add(x);
                x.updateTransform();
                p.push(x);
                t.group.add(x);
                x.decomposeTransform();
            }), p;
        }(this, t, e);
        !function(t, e, n) {
            if (v(t.axis)) return;
            var i = t.get("axisLabel.showMinLabel"), r = t.get("axisLabel.showMaxLabel");
            e = e || [];
            n = n || [];
            var a = e[0], o = e[1], s = e[e.length - 1], l = e[e.length - 2], c = n[0], u = n[1], A = n[n.length - 1], h = n[n.length - 2];
            !1 === i ? (C(a), C(c)) : _(a, o) && (i ? (C(o), C(u)) : (C(a), C(c)));
            !1 === r ? (C(s), C(A)) : _(l, s) && (r ? (C(l), C(h)) : (C(s), C(A)));
        }(t, i, n);
        (function(t, e, n) {
            var i = e.axis, r = e.getModel("minorTick");
            if (!r.get("show") || i.scale.isBlank()) return;
            var o = i.getMinorTicksCoords();
            if (!o.length) return;
            for(var s = r.getModel("lineStyle"), l = n.tickDirection * r.get("length"), c = a(s.getLineStyle(), a(e.getModel("axisTick").getLineStyle(), {
                stroke: e.get("axisLine.lineStyle.color")
            })), u = 0; u < o.length; u++)for(var A = k(o[u], t._transform, l, c, "minorticks_" + u), h = 0; h < A.length; h++)t.group.add(A[h]);
        })(this, t, e);
    },
    axisName: function() {
        var t = this.opt, e = this.axisModel, n = r(t.axisName, e.get("name"));
        if (n) {
            var i, a, s = e.get("nameLocation"), u = t.nameDirection, A = e.getModel("nameTextStyle"), f = e.get("nameGap") || 0, p = this.axisModel.axis.getExtent(), g = p[0] > p[1] ? -1 : 1, v = [
                "start" === s ? p[0] - g * f : "end" === s ? p[1] + g * f : (p[0] + p[1]) / 2,
                S(s) ? t.labelOffset + u * f : 0
            ], y = e.get("nameRotate");
            null != y && (y = y * m / 180);
            S(s) ? i = x(t.rotation, null != y ? y : t.rotation, u) : (i = function(t, e, n, i) {
                var r, a, o = d(n - t.rotation), s = i[0] > i[1], l = "start" === e && !s || "start" !== e && s;
                h(o - m / 2) ? (a = l ? "bottom" : "top", r = "center") : h(o - 1.5 * m) ? (a = l ? "top" : "bottom", r = "center") : (a = "middle", r = o < 1.5 * m && o > m / 2 ? l ? "left" : "right" : l ? "right" : "left");
                return {
                    rotation: o,
                    textAlign: r,
                    textVerticalAlign: a
                };
            }(t, s, y || 0, p), null != (a = t.axisNameAvailableWidth) && (a = Math.abs(a / Math.sin(i.rotation)), !isFinite(a) && (a = null)));
            var w = A.getFont(), C = e.get("nameTruncate", !0) || {}, _ = C.ellipsis, k = r(t.nameTruncateMaxWidth, C.maxWidth, a), I = null != _ && null != k ? l.truncateText(n, k, w, _, {
                minChar: 2,
                placeholder: C.placeholder
            }) : n, L = e.get("tooltip", !0), M = e.mainType, T = {
                componentType: M,
                name: n,
                $vars: [
                    "name"
                ]
            };
            T[M + "Index"] = e.componentIndex;
            var D = new c.Text({
                anid: "name",
                __fullText: n,
                __truncatedText: I,
                position: v,
                rotation: i.rotation,
                silent: B(e),
                z2: 1,
                tooltip: L && L.show ? o({
                    content: n,
                    formatter: function() {
                        return n;
                    },
                    formatterParams: T
                }, L) : null
            });
            c.setTextStyle(D.style, A, {
                text: I,
                textFont: w,
                textFill: A.getTextColor() || e.get("axisLine.lineStyle.color"),
                textAlign: A.get("align") || i.textAlign,
                textVerticalAlign: A.get("verticalAlign") || i.textVerticalAlign
            });
            e.get("triggerEvent") && (D.eventData = b(e), D.eventData.targetType = "axisName", D.eventData.name = n);
            this._dumbGroup.add(D);
            D.updateTransform();
            this.group.add(D);
            D.decomposeTransform();
        }
    }
}, b = y.makeAxisEventDataBase = function(t) {
    var e = {
        componentType: t.mainType,
        componentIndex: t.componentIndex
    };
    return e[t.mainType + "Index"] = t.componentIndex, e;
}, x = y.innerTextLayout = function(t, e, n) {
    var i, r, a = d(e - t);
    return h(a) ? (r = n > 0 ? "top" : "bottom", i = "center") : h(a - m) ? (r = n > 0 ? "bottom" : "top", i = "center") : (r = "middle", i = a > 0 && a < m ? n > 0 ? "right" : "left" : n > 0 ? "left" : "right"), {
        rotation: a,
        textAlign: i,
        textVerticalAlign: r
    };
};
var B = y.isLabelSilent = function(t) {
    var e = t.get("tooltip");
    return t.get("silent") || !(t.get("triggerEvent") || e && e.show);
};
function C(t) {
    t && (t.ignore = !0);
}
function _(t, e, n) {
    var i = t && t.getBoundingRect().clone(), r = e && e.getBoundingRect().clone();
    if (i && r) {
        var a = p.identity([]);
        return p.rotate(a, a, -t.rotation), i.applyTransform(p.mul([], a, t.getLocalTransform())), r.applyTransform(p.mul([], a, e.getLocalTransform())), i.intersect(r);
    }
}
function S(t) {
    return "middle" === t || "center" === t;
}
function k(t, e, n, i, r) {
    for(var a = [], o = [], s = [], l = 0; l < t.length; l++){
        var u = t[l].coord;
        o[0] = u;
        o[1] = 0;
        s[0] = u;
        s[1] = n;
        e && (g(o, o, e), g(s, s, e));
        var A = new c.Line({
            anid: r + "_" + t[l].tickValue,
            subPixelOptimize: !0,
            shape: {
                x1: o[0],
                y1: o[1],
                x2: s[0],
                y2: s[1]
            },
            style: i,
            z2: 2,
            silent: !0
        });
        a.push(A);
    }
    return a;
}
var I = y;
module.exports = I;
