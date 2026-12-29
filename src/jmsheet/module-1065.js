require("./module-51.js").__DEV__;
var i = require("./module-23.js"), r = require("./module-3.js"), a = require("./module-32.js"), o = require("./module-517.js").setLabel, s = require("./module-75.js"), l = require("./module-1066.js"), c = require("./module-72.js"), u = require("./module-172.js"), A = require("./module-149.js").throttle, h = require("./module-240.js").createClipPath, d = require("./module-1067.js"), f = [
    "itemStyle",
    "barBorderWidth"
], p = [
    0,
    0
];
r.extend(s.prototype, l);
var g = i.extendChartView({
    type: "bar",
    render: function(t, e, n) {
        this._updateDrawMode(t);
        var i = t.get("coordinateSystem");
        return "cartesian2d" !== i && "polar" !== i || (this._isLargeDraw ? this._renderLarge(t, e, n) : this._renderNormal(t, e, n)), this.group;
    },
    incrementalPrepareRender: function(t, e, n) {
        this._clear();
        this._updateDrawMode(t);
    },
    incrementalRender: function(t, e, n, i) {
        this._incrementalRenderLarge(t, e);
    },
    _updateDrawMode: function(t) {
        var e = t.pipelineContext.large;
        (null == this._isLargeDraw || e ^ this._isLargeDraw) && (this._isLargeDraw = e, this._clear());
    },
    _renderNormal: function(t, e, n) {
        var i, r = this.group, o = t.getData(), s = this._data, l = t.coordinateSystem, c = l.getBaseAxis();
        "cartesian2d" === l.type ? i = c.isHorizontal() : "polar" === l.type && (i = "angle" === c.dim);
        var A = t.isAnimationEnabled() ? t : null, h = t.get("clip", !0), d = function(t, e) {
            var n = t.getArea && t.getArea();
            if ("cartesian2d" === t.type) {
                var i = t.getBaseAxis();
                if ("category" !== i.type || !i.onBand) {
                    var r = e.getLayout("bandWidth");
                    i.isHorizontal() ? (n.x -= r, n.width += 2 * r) : (n.y -= r, n.height += 2 * r);
                }
            }
            return n;
        }(l, o);
        r.removeClipPath();
        var f = t.get("roundCap", !0), p = t.get("showBackground", !0), g = t.getModel("backgroundStyle"), v = g.get("barBorderRadius") || 0, m = [], C = this._backgroundEls || [], S = function(t) {
            var e = B[l.type](o, t), n = function(t, e, n) {
                var i = "polar" === t.type ? a.Sector : a.Rect;
                return new i({
                    shape: L(e, n, t),
                    silent: !0,
                    z2: 0
                });
            }(l, i, e);
            return n.useStyle(g.getBarItemStyle()), "cartesian2d" === l.type && n.setShape("r", v), m[t] = n, n;
        };
        o.diff(s).add(function(e) {
            var n = o.getItemModel(e), a = B[l.type](o, e, n);
            if (p && S(e), o.hasValue(e)) {
                if (h) {
                    if (y[l.type](d, a)) return void r.remove(s);
                }
                var s = w[l.type](e, a, i, A, !1, f);
                o.setItemGraphicEl(e, s);
                r.add(s);
                _(s, o, e, n, a, t, i, "polar" === l.type);
            }
        }).update(function(e, n) {
            var c = o.getItemModel(e), u = B[l.type](o, e, c);
            if (p) {
                var b;
                0 === C.length ? b = S(n) : ((b = C[n]).useStyle(g.getBarItemStyle()), "cartesian2d" === l.type && b.setShape("r", v), m[e] = b);
                var x = B[l.type](o, e), k = L(i, x, l);
                a.updateProps(b, {
                    shape: k
                }, A, e);
            }
            var I = s.getItemGraphicEl(n);
            if (o.hasValue(e)) {
                if (h) {
                    if (y[l.type](d, u)) return void r.remove(I);
                }
                I ? a.updateProps(I, {
                    shape: u
                }, A, e) : I = w[l.type](e, u, i, A, !0, f);
                o.setItemGraphicEl(e, I);
                r.add(I);
                _(I, o, e, c, u, t, i, "polar" === l.type);
            } else r.remove(I);
        }).remove(function(t) {
            var e = s.getItemGraphicEl(t);
            "cartesian2d" === l.type ? e && b(t, A, e) : e && x(t, A, e);
        }).execute();
        var k = this._backgroundGroup || (this._backgroundGroup = new u);
        k.removeAll();
        for(var I = 0; I < m.length; ++I)k.add(m[I]);
        r.add(k);
        this._backgroundEls = m;
        this._data = o;
    },
    _renderLarge: function(t, e, n) {
        this._clear();
        k(t, this.group);
        var i = t.get("clip", !0) ? h(t.coordinateSystem, !1, t) : null;
        i ? this.group.setClipPath(i) : this.group.removeClipPath();
    },
    _incrementalRenderLarge: function(t, e) {
        this._removeBackground();
        k(e, this.group, !0);
    },
    dispose: r.noop,
    remove: function(t) {
        this._clear(t);
    },
    _clear: function(t) {
        var e = this.group, n = this._data;
        t && t.get("animation") && n && !this._isLargeDraw ? (this._removeBackground(), this._backgroundEls = [], n.eachItemGraphicEl(function(e) {
            "sector" === e.type ? x(e.dataIndex, t, e) : b(e.dataIndex, t, e);
        })) : e.removeAll();
        this._data = null;
    },
    _removeBackground: function() {
        this.group.remove(this._backgroundGroup);
        this._backgroundGroup = null;
    }
}), v = Math.max, m = Math.min, y = {
    cartesian2d: function(t, e) {
        var n = e.width < 0 ? -1 : 1, i = e.height < 0 ? -1 : 1;
        n < 0 && (e.x += e.width, e.width = -e.width);
        i < 0 && (e.y += e.height, e.height = -e.height);
        var r = v(e.x, t.x), a = m(e.x + e.width, t.x + t.width), o = v(e.y, t.y), s = m(e.y + e.height, t.y + t.height);
        e.x = r;
        e.y = o;
        e.width = a - r;
        e.height = s - o;
        var l = e.width < 0 || e.height < 0;
        return n < 0 && (e.x += e.width, e.width = -e.width), i < 0 && (e.y += e.height, e.height = -e.height), l;
    },
    polar: function(t, e) {
        var n = e.r0 <= e.r ? 1 : -1;
        if (n < 0) {
            var i = e.r;
            e.r = e.r0;
            e.r0 = i;
        }
        i = m(e.r, t.r);
        var r = v(e.r0, t.r0);
        e.r = i;
        e.r0 = r;
        var a = i - r < 0;
        if (n < 0) {
            i = e.r;
            e.r = e.r0;
            e.r0 = i;
        }
        return a;
    }
}, w = {
    cartesian2d: function(t, e, n, i, o) {
        var s = new a.Rect({
            shape: r.extend({}, e),
            z2: 1
        });
        if (s.name = "item", i) {
            var l = n ? "height" : "width", c = {};
            s.shape[l] = 0;
            c[l] = e[l];
            a[o ? "updateProps" : "initProps"](s, {
                shape: c
            }, i, t);
        }
        return s;
    },
    polar: function(t, e, n, i, o, s) {
        var l = e.startAngle < e.endAngle, c = new (!n && s ? d : a.Sector)({
            shape: r.defaults({
                clockwise: l
            }, e),
            z2: 1
        });
        if (c.name = "item", i) {
            var u = n ? "r" : "endAngle", A = {};
            c.shape[u] = n ? 0 : e.startAngle;
            A[u] = e[u];
            a[o ? "updateProps" : "initProps"](c, {
                shape: A
            }, i, t);
        }
        return c;
    }
};
function b(t, e, n) {
    n.style.text = null;
    a.updateProps(n, {
        shape: {
            width: 0
        }
    }, e, t, function() {
        n.parent && n.parent.remove(n);
    });
}
function x(t, e, n) {
    n.style.text = null;
    a.updateProps(n, {
        shape: {
            r: n.shape.r0
        }
    }, e, t, function() {
        n.parent && n.parent.remove(n);
    });
}
var B = {
    cartesian2d: function(t, e, n) {
        var i = t.getItemLayout(e), r = n ? function(t, e) {
            var n = t.get(f) || 0, i = isNaN(e.width) ? Number.MAX_VALUE : Math.abs(e.width), r = isNaN(e.height) ? Number.MAX_VALUE : Math.abs(e.height);
            return Math.min(n, i, r);
        }(n, i) : 0, a = i.width > 0 ? 1 : -1, o = i.height > 0 ? 1 : -1;
        return {
            x: i.x + a * r / 2,
            y: i.y + o * r / 2,
            width: i.width - a * r,
            height: i.height - o * r
        };
    },
    polar: function(t, e, n) {
        var i = t.getItemLayout(e);
        return {
            cx: i.cx,
            cy: i.cy,
            r0: i.r0,
            r: i.r,
            startAngle: i.startAngle,
            endAngle: i.endAngle
        };
    }
};
function C(t) {
    return null != t.startAngle && null != t.endAngle && t.startAngle === t.endAngle;
}
function _(t, e, n, i, s, l, c, u) {
    var A = e.getItemVisual(n, "color"), h = e.getItemVisual(n, "opacity"), d = e.getVisual("borderColor"), f = i.getModel("itemStyle"), p = i.getModel("emphasis.itemStyle").getBarItemStyle();
    u || t.setShape("r", f.get("barBorderRadius") || 0);
    t.useStyle(r.defaults({
        stroke: C(s) ? "none" : d,
        fill: C(s) ? "none" : A,
        opacity: h
    }, f.getBarItemStyle()));
    var g = i.getShallow("cursor");
    g && t.attr("cursor", g);
    var v = c ? s.height > 0 ? "bottom" : "top" : s.width > 0 ? "left" : "right";
    u || o(t.style, p, i, A, l, n, v);
    C(s) && (p.fill = p.stroke = "none");
    a.setHoverStyle(t, p);
}
var S = c.extend({
    type: "largeBar",
    shape: {
        points: []
    },
    buildPath: function(t, e) {
        for(var n = e.points, i = this.__startPoint, r = this.__baseDimIdx, a = 0; a < n.length; a += 2)i[r] = n[a + r], t.moveTo(i[0], i[1]), t.lineTo(n[a], n[a + 1]);
    }
});
function k(t, e, n) {
    var i = t.getData(), r = [], a = i.getLayout("valueAxisHorizontal") ? 1 : 0;
    r[1 - a] = i.getLayout("valueAxisStart");
    var o = i.getLayout("largeDataIndices"), s = i.getLayout("barWidth"), l = t.getModel("backgroundStyle");
    if (t.get("showBackground", !0)) {
        var c = i.getLayout("largeBackgroundPoints"), u = [];
        u[1 - a] = i.getLayout("backgroundStart");
        var A = new S({
            shape: {
                points: c
            },
            incremental: !!n,
            __startPoint: u,
            __baseDimIdx: a,
            __largeDataIndices: o,
            __barWidth: s,
            silent: !0,
            z2: 0
        });
        !function(t, e, n) {
            var i = e.get("borderColor") || e.get("color"), r = e.getItemStyle([
                "color",
                "borderColor"
            ]);
            t.useStyle(r);
            t.style.fill = null;
            t.style.stroke = i;
            t.style.lineWidth = n.getLayout("barWidth");
        }(A, l, i);
        e.add(A);
    }
    var h = new S({
        shape: {
            points: i.getLayout("largePoints")
        },
        incremental: !!n,
        __startPoint: r,
        __baseDimIdx: a,
        __largeDataIndices: o,
        __barWidth: s
    });
    e.add(h);
    (function(t, e, n) {
        var i = n.getVisual("borderColor") || n.getVisual("color"), r = e.getModel("itemStyle").getItemStyle([
            "color",
            "borderColor"
        ]);
        t.useStyle(r);
        t.style.fill = null;
        t.style.stroke = i;
        t.style.lineWidth = n.getLayout("barWidth");
    })(h, t, i);
    h.seriesIndex = t.seriesIndex;
    t.get("silent") || (h.on("mousedown", I), h.on("mousemove", I));
}
var I = A(function(t) {
    var e = function(t, e, n) {
        var i = t.__baseDimIdx, r = 1 - i, a = t.shape.points, o = t.__largeDataIndices, s = Math.abs(t.__barWidth / 2), l = t.__startPoint[r];
        p[0] = e;
        p[1] = n;
        for(var c = p[i], u = p[1 - i], A = c - s, h = c + s, d = 0, f = a.length / 2; d < f; d++){
            var g = 2 * d, v = a[g + i], m = a[g + r];
            if (v >= A && v <= h && (l <= m ? u >= l && u <= m : u >= m && u <= l)) return o[d];
        }
        return -1;
    }(this, t.offsetX, t.offsetY);
    this.dataIndex = e >= 0 ? e : null;
}, 30, !1);
function L(t, e, n) {
    var i, r = "polar" === n.type;
    return i = r ? n.getArea() : n.grid.getRect(), r ? {
        cx: i.cx,
        cy: i.cy,
        r0: t ? i.r0 : e.r0,
        r: t ? i.r : e.r,
        startAngle: t ? e.startAngle : 0,
        endAngle: t ? e.endAngle : 2 * Math.PI
    } : {
        x: t ? e.x : i.x,
        y: t ? i.y : e.y,
        width: t ? e.width : i.width,
        height: t ? i.height : e.height
    };
}
module.exports = g;
