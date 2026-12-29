require("./module-51.js").__DEV__;
var i = require("./module-3.js"), r = require("./module-234.js").fromPoints, a = require("./module-239.js"), o = require("./module-291.js"), s = require("./module-1055.js"), l = require("./module-32.js"), c = require("./module-47.js"), u = require("./module-511.js"), A = u.Polyline, h = u.Polygon, d = require("./module-116.js"), f = require("./module-510.js"), p = f.prepareDataCoordInfo, g = f.getStackedOnPoint, v = require("./module-240.js"), m = v.createGridClipPath, y = v.createPolarClipPath;
function w(t, e) {
    if (t.length === e.length) {
        for(var n = 0; n < t.length; n++){
            var i = t[n], r = e[n];
            if (i[0] !== r[0] || i[1] !== r[1]) return;
        }
        return !0;
    }
}
function b(t, e) {
    var n = [], i = [], a = [], o = [];
    return r(t, n, i), r(e, a, o), Math.max(Math.abs(n[0] - a[0]), Math.abs(n[1] - a[1]), Math.abs(i[0] - o[0]), Math.abs(i[1] - o[1]));
}
function x(t) {
    return "number" == typeof t ? t : t ? .5 : 0;
}
function B(t, e, n) {
    for(var i = e.getBaseAxis(), r = "x" === i.dim || "radius" === i.dim ? 0 : 1, a = [], o = 0; o < t.length - 1; o++){
        var s = t[o + 1], l = t[o];
        a.push(l);
        var c = [];
        switch(n){
            case "end":
                c[r] = s[r];
                c[1 - r] = l[1 - r];
                a.push(c);
                break;
            case "middle":
                var u = (l[r] + s[r]) / 2, A = [];
                c[r] = A[r] = u;
                c[1 - r] = l[1 - r];
                A[1 - r] = s[1 - r];
                a.push(c);
                a.push(A);
                break;
            default:
                c[r] = l[r];
                c[1 - r] = s[1 - r];
                a.push(c);
        }
    }
    return t[o] && a.push(t[o]), a;
}
function C(t, e, n) {
    var r = t.get("showAllSymbol"), a = "auto" === r;
    if (!r || a) {
        var s = n.getAxesByScale("ordinal")[0];
        if (s && (!a || !function(t, e) {
            var n = t.getExtent(), i = Math.abs(n[1] - n[0]) / t.scale.count();
            isNaN(i) && (i = 0);
            for(var r = e.count(), a = Math.max(1, Math.round(r / 5)), s = 0; s < r; s += a)if (1.5 * o.getSymbolSize(e, s)[t.isHorizontal() ? 1 : 0] > i) return !1;
            return !0;
        }(s, e))) {
            var l = e.mapDimension(s.dim), c = {};
            return i.each(s.getViewLabels(), function(t) {
                c[t.tickValue] = 1;
            }), function(t) {
                return !c.hasOwnProperty(e.get(l, t));
            };
        }
    }
}
function _(t, e, n) {
    if ("cartesian2d" === t.type) {
        var i = t.getBaseAxis().isHorizontal(), r = m(t, e, n);
        if (!n.get("clip", !0)) {
            var a = r.shape, o = Math.max(a.width, a.height);
            i ? (a.y -= o, a.height += 2 * o) : (a.x -= o, a.width += 2 * o);
        }
        return r;
    }
    return y(t, e, n);
}
var S = d.extend({
    type: "line",
    init: function() {
        var t = new l.Group, e = new a;
        this.group.add(e.group);
        this._symbolDraw = e;
        this._lineGroup = t;
    },
    render: function(t, e, n) {
        var r = t.coordinateSystem, a = this.group, o = t.getData(), s = t.getModel("lineStyle"), c = t.getModel("areaStyle"), u = o.mapArray(o.getItemLayout), A = "polar" === r.type, h = this._coordSys, d = this._symbolDraw, f = this._polyline, v = this._polygon, m = this._lineGroup, y = t.get("animation"), b = !c.isEmpty(), S = c.get("origin"), k = function(t, e, n) {
            if (!n.valueDim) return [];
            for(var i = [], r = 0, a = e.count(); r < a; r++)i.push(g(n, t, e, r));
            return i;
        }(r, o, p(r, o, S)), I = t.get("showSymbol"), L = I && !A && C(t, o, r), M = this._data;
        M && M.eachItemGraphicEl(function(t, e) {
            t.__temp && (a.remove(t), M.setItemGraphicEl(e, null));
        });
        I || d.remove();
        a.add(m);
        var T, D = !A && t.get("step");
        r && r.getArea && t.get("clip", !0) && (null != (T = r.getArea()).width ? (T.x -= .1, T.y -= .1, T.width += .2, T.height += .2) : T.r0 && (T.r0 -= .5, T.r1 += .5));
        this._clipShapeForSymbol = T;
        f && h.type === r.type && D === this._step ? (b && !v ? v = this._newPolygon(u, k, r, y) : v && !b && (m.remove(v), v = this._polygon = null), m.setClipPath(_(r, !1, t)), I && d.updateData(o, {
            isIgnore: L,
            clipShape: T
        }), o.eachItemGraphicEl(function(t) {
            t.stopAnimation(!0);
        }), w(this._stackedOnPoints, k) && w(this._points, u) || (y ? this._updateAnimation(o, k, r, n, D, S) : (D && (u = B(u, r, D), k = B(k, r, D)), f.setShape({
            points: u
        }), v && v.setShape({
            points: u,
            stackedOnPoints: k
        })))) : (I && d.updateData(o, {
            isIgnore: L,
            clipShape: T
        }), D && (u = B(u, r, D), k = B(k, r, D)), f = this._newPolyline(u, r, y), b && (v = this._newPolygon(u, k, r, y)), m.setClipPath(_(r, !0, t)));
        var F = function(t, e) {
            var n = t.getVisual("visualMeta");
            if (n && n.length && t.count() && "cartesian2d" === e.type) {
                for(var r, a, o = n.length - 1; o >= 0; o--){
                    var s = n[o].dimension, c = t.dimensions[s], u = t.getDimensionInfo(c);
                    if ("x" === (r = u && u.coordDim) || "y" === r) {
                        a = n[o];
                        break;
                    }
                }
                if (a) {
                    var A = e.getAxis(r), h = i.map(a.stops, function(t) {
                        return {
                            coord: A.toGlobalCoord(A.dataToCoord(t.value)),
                            color: t.color
                        };
                    }), d = h.length, f = a.outerColors.slice();
                    d && h[0].coord > h[d - 1].coord && (h.reverse(), f.reverse());
                    var p = h[0].coord - 10, g = h[d - 1].coord + 10, v = g - p;
                    if (v < .001) return "transparent";
                    i.each(h, function(t) {
                        t.offset = (t.coord - p) / v;
                    });
                    h.push({
                        offset: d ? h[d - 1].offset : .5,
                        color: f[1] || "transparent"
                    });
                    h.unshift({
                        offset: d ? h[0].offset : .5,
                        color: f[0] || "transparent"
                    });
                    var m = new l.LinearGradient(0, 0, 0, 0, h, !0);
                    return m[r] = p, m[r + "2"] = g, m;
                }
            }
        }(o, r) || o.getVisual("color");
        f.useStyle(i.defaults(s.getLineStyle(), {
            fill: "none",
            stroke: F,
            lineJoin: "bevel"
        }));
        var E = t.get("smooth");
        if (E = x(t.get("smooth")), f.setShape({
            smooth: E,
            smoothMonotone: t.get("smoothMonotone"),
            connectNulls: t.get("connectNulls")
        }), v) {
            var O = o.getCalculationInfo("stackedOnSeries"), P = 0;
            v.useStyle(i.defaults(c.getAreaStyle(), {
                fill: F,
                opacity: .7,
                lineJoin: "bevel"
            }));
            O && (P = x(O.get("smooth")));
            v.setShape({
                smooth: E,
                stackedOnSmooth: P,
                smoothMonotone: t.get("smoothMonotone"),
                connectNulls: t.get("connectNulls")
            });
        }
        this._data = o;
        this._coordSys = r;
        this._stackedOnPoints = k;
        this._points = u;
        this._step = D;
        this._valueOrigin = S;
    },
    dispose: function() {},
    highlight: function(t, e, n, i) {
        var r = t.getData(), a = c.queryDataIndex(r, i);
        if (!(a instanceof Array) && null != a && a >= 0) {
            var s = r.getItemGraphicEl(a);
            if (!s) {
                var l = r.getItemLayout(a);
                if (!l) return;
                if (this._clipShapeForSymbol && !this._clipShapeForSymbol.contain(l[0], l[1])) return;
                (s = new o(r, a)).position = l;
                s.setZ(t.get("zlevel"), t.get("z"));
                s.ignore = isNaN(l[0]) || isNaN(l[1]);
                s.__temp = !0;
                r.setItemGraphicEl(a, s);
                s.stopSymbolAnimation(!0);
                this.group.add(s);
            }
            s.highlight();
        } else d.prototype.highlight.call(this, t, e, n, i);
    },
    downplay: function(t, e, n, i) {
        var r = t.getData(), a = c.queryDataIndex(r, i);
        if (null != a && a >= 0) {
            var o = r.getItemGraphicEl(a);
            o && (o.__temp ? (r.setItemGraphicEl(a, null), this.group.remove(o)) : o.downplay());
        } else d.prototype.downplay.call(this, t, e, n, i);
    },
    _newPolyline: function(t) {
        var e = this._polyline;
        return e && this._lineGroup.remove(e), e = new A({
            shape: {
                points: t
            },
            silent: !0,
            z2: 10
        }), this._lineGroup.add(e), this._polyline = e, e;
    },
    _newPolygon: function(t, e) {
        var n = this._polygon;
        return n && this._lineGroup.remove(n), n = new h({
            shape: {
                points: t,
                stackedOnPoints: e
            },
            silent: !0
        }), this._lineGroup.add(n), this._polygon = n, n;
    },
    _updateAnimation: function(t, e, n, i, r, a) {
        var o = this._polyline, c = this._polygon, u = t.hostModel, A = s(this._data, t, this._stackedOnPoints, e, this._coordSys, n, this._valueOrigin, a), h = A.current, d = A.stackedOnCurrent, f = A.next, p = A.stackedOnNext;
        if (r && (h = B(A.current, n, r), d = B(A.stackedOnCurrent, n, r), f = B(A.next, n, r), p = B(A.stackedOnNext, n, r)), b(h, f) > 3e3 || c && b(d, p) > 3e3) return o.setShape({
            points: f
        }), void (c && c.setShape({
            points: f,
            stackedOnPoints: p
        }));
        o.shape.__points = A.current;
        o.shape.points = h;
        l.updateProps(o, {
            shape: {
                points: f
            }
        }, u);
        c && (c.setShape({
            points: h,
            stackedOnPoints: d
        }), l.updateProps(c, {
            shape: {
                points: f,
                stackedOnPoints: p
            }
        }, u));
        for(var g = [], v = A.status, m = 0; m < v.length; m++){
            if ("=" === v[m].cmd) {
                var y = t.getItemGraphicEl(v[m].idx1);
                y && g.push({
                    el: y,
                    ptIdx: m
                });
            }
        }
        o.animators && o.animators.length && o.animators[0].during(function() {
            for(var t = 0; t < g.length; t++){
                g[t].el.attr("position", o.shape.__points[g[t].ptIdx]);
            }
        });
    },
    remove: function(t) {
        var e = this.group, n = this._data;
        this._lineGroup.removeAll();
        this._symbolDraw.remove(!0);
        n && n.eachItemGraphicEl(function(t, i) {
            t.__temp && (e.remove(t), n.setItemGraphicEl(i, null));
        });
        this._polyline = this._polygon = this._coordSys = this._points = this._stackedOnPoints = this._data = null;
    }
});
module.exports = S;
