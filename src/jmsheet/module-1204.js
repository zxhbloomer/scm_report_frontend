require("./module-51.js").__DEV__;
var i = require("./module-3.js"), r = require("./module-32.js"), a = require("./module-360.js").getDefaultLabel, o = require("./module-132.js"), s = require("./module-290.js").getLayoutOnAxis, l = require("./module-175.js"), c = require("./module-80.js"), u = require("./module-75.js"), A = require("./module-116.js"), h = require("./module-240.js").createClipPath, d = require("./module-1205.js"), f = require("./module-1206.js"), p = require("./module-1207.js"), g = require("./module-1208.js"), v = require("./module-1209.js"), m = r.CACHED_LABEL_STYLE_PROPERTIES, y = [
    "itemStyle"
], w = [
    "emphasis",
    "itemStyle"
], b = [
    "label"
], x = [
    "emphasis",
    "label"
], B = "e\0\0", C = {
    cartesian2d: d,
    geo: f,
    singleAxis: p,
    polar: g,
    calendar: v
};
function _(t, e, n, i, r) {
    null == n[t] || r || (e[t] = n[t], n[t] = i[t]);
}
function S(t, e, n, o) {
    var l = t.get("renderItem"), c = t.coordinateSystem, u = {};
    c && (u = c.prepareCustoms ? c.prepareCustoms() : C[c.type](c));
    var A, h, d, f, p, g = i.defaults({
        getWidth: o.getWidth,
        getHeight: o.getHeight,
        getZr: o.getZr,
        getDevicePixelRatio: o.getDevicePixelRatio,
        value: function(t, n) {
            return null == n && (n = A), e.get(e.getDimension(t || 0), n);
        },
        style: function(n, o) {
            null == o && (o = A);
            B(o);
            var s = h.getModel(y).getItemStyle();
            null != p && (s.fill = p);
            var l = e.getItemVisual(o, "opacity");
            null != l && (s.opacity = l);
            var c = n ? D(n, d) : d;
            return r.setTextStyle(s, c, null, {
                autoColor: p,
                isRectText: !0
            }), s.text = c.getShallow("show") ? i.retrieve2(t.getFormattedLabel(o, "normal"), a(e, o)) : null, n && F(s, n), s;
        },
        styleEmphasis: function(n, o) {
            null == o && (o = A);
            B(o);
            var s = h.getModel(w).getItemStyle(), l = n ? D(n, f) : f;
            return r.setTextStyle(s, l, null, {
                isRectText: !0
            }, !0), s.text = l.getShallow("show") ? i.retrieve3(t.getFormattedLabel(o, "emphasis"), t.getFormattedLabel(o, "normal"), a(e, o)) : null, n && F(s, n), s;
        },
        visual: function(t, n) {
            return null == n && (n = A), e.getItemVisual(n, t);
        },
        barLayout: function(t) {
            if (c.getBaseAxis) {
                var e = c.getBaseAxis();
                return s(i.defaults({
                    axis: e
                }, t), o);
            }
        },
        currentSeriesIndices: function() {
            return n.getCurrentSeriesIndices();
        },
        font: function(t) {
            return r.getFont(t, n);
        }
    }, u.api || {}), v = {
        context: {},
        seriesId: t.id,
        seriesName: t.name,
        seriesIndex: t.seriesIndex,
        coordSys: u.coordSys,
        dataInsideLength: e.count(),
        encode: k(t.getData())
    }, m = !0;
    return function(t, n) {
        return A = t, m = !0, l && l(i.defaults({
            dataIndexInside: t,
            dataIndex: e.getRawIndex(t),
            actionType: n ? n.type : null
        }, v), g);
    };
    function B(t) {
        null == t && (t = A);
        m && (h = e.getItemModel(t), d = h.getModel(b), f = h.getModel(x), p = e.getItemVisual(t, "color"), m = !1);
    }
}
function k(t) {
    var e = {};
    return i.each(t.dimensions, function(n, i) {
        var r = t.getDimensionInfo(n);
        if (!r.isExtraCoord) {
            var a = r.coordDim;
            (e[a] = e[a] || [])[r.coordDimIndex] = i;
        }
    }), e;
}
function I(t, e, n, i, r, a) {
    return (t = L(t, e, n, i, r, a, !0)) && a.setItemGraphicEl(e, t), t;
}
function L(t, e, n, a, o, s, c) {
    var u, A = !n, h = (n = n || {}).type, d = n.shape, f = n.style;
    if (t && (A || null != h && h !== t.__customGraphicType || "path" === h && (u = d) && (u.hasOwnProperty("pathData") || u.hasOwnProperty("d")) && O(d) !== t.__customPathData || "image" === h && P(f, "image") && f.image !== t.__customImagePath || "text" === h && P(d, "text") && f.text !== t.__customText) && (o.remove(t), t = null), !A) {
        var p = !t;
        return !t && (t = function(t) {
            var e, n = t.type;
            if ("path" === n) {
                var i = t.shape, a = null != i.width && null != i.height ? {
                    x: i.x || 0,
                    y: i.y || 0,
                    width: i.width,
                    height: i.height
                } : null, o = O(i);
                (e = r.makePath(o, null, a, i.layout || "center")).__customPathData = o;
            } else if ("image" === n) (e = new r.Image({})).__customImagePath = t.style.image;
            else if ("text" === n) (e = new r.Text({})).__customText = t.style.text;
            else if ("group" === n) e = new r.Group;
            else {
                if ("compoundPath" === n) throw new Error('"compoundPath" is not supported yet.');
                e = new (r.getShapeClass(n));
            }
            return e.__customGraphicType = n, e.name = t.name, e;
        }(n)), function(t, e, n, a, o, s, l) {
            var c = {}, u = n.style || {};
            if (n.shape && (c.shape = i.clone(n.shape)), n.position && (c.position = n.position.slice()), n.scale && (c.scale = n.scale.slice()), n.origin && (c.origin = n.origin.slice()), n.rotation && (c.rotation = n.rotation), "image" === t.type && n.style) {
                var A = c.style = {};
                i.each([
                    "x",
                    "y",
                    "width",
                    "height"
                ], function(e) {
                    _(e, A, u, t.style, s);
                });
            }
            "text" === t.type && n.style && (A = c.style = {}, i.each([
                "x",
                "y"
            ], function(e) {
                _(e, A, u, t.style, s);
            }), !u.hasOwnProperty("textFill") && u.fill && (u.textFill = u.fill), !u.hasOwnProperty("textStroke") && u.stroke && (u.textStroke = u.stroke));
            if ("group" !== t.type && (t.useStyle(u), s)) {
                t.style.opacity = 0;
                var h = u.opacity;
                null == h && (h = 1);
                r.initProps(t, {
                    style: {
                        opacity: h
                    }
                }, a, e);
            }
            s ? t.attr(c) : r.updateProps(t, c, a, e);
            n.hasOwnProperty("z2") && t.attr("z2", n.z2 || 0);
            n.hasOwnProperty("silent") && t.attr("silent", n.silent);
            n.hasOwnProperty("invisible") && t.attr("invisible", n.invisible);
            n.hasOwnProperty("ignore") && t.attr("ignore", n.ignore);
            n.hasOwnProperty("info") && t.attr("info", n.info);
            var d = n.styleEmphasis;
            r.setElementHoverStyle(t, d);
            l && r.setAsHighDownDispatcher(t, !1 !== d);
        }(t, e, n, a, 0, p, c), "group" === h && function(t, e, n, i, r) {
            var a = n.children, o = a ? a.length : 0, s = n.$mergeChildren, c = "byName" === s || n.diffChildrenByName, u = !1 === s;
            if (!o && !c && !u) return;
            if (c) return A = {
                oldChildren: t.children() || [],
                newChildren: a || [],
                dataIndex: e,
                animatableModel: i,
                group: t,
                data: r
            }, void new l(A.oldChildren, A.newChildren, M, M, A).add(T).update(T).remove(E).execute();
            var A;
            u && t.removeAll();
            for(var h = 0; h < o; h++)a[h] && L(t.childAt(h), e, a[h], i, t, r);
        }(t, e, n, a, s), o.add(t), t;
    }
}
function M(t, e) {
    var n = t && t.name;
    return null != n ? n : B + e;
}
function T(t, e) {
    var n = this.context, i = null != t ? n.newChildren[t] : null;
    L(null != e ? n.oldChildren[e] : null, n.dataIndex, i, n.animatableModel, n.group, n.data);
}
function D(t, e) {
    var n = new u({}, e);
    return i.each(m, function(e, i) {
        t.hasOwnProperty(e) && (n.option[i] = t[e]);
    }), n;
}
function F(t, e) {
    for(var n in e)!e.hasOwnProperty(n) && m.hasOwnProperty(n) || (t[n] = e[n]);
}
function E(t) {
    var e = this.context, n = e.oldChildren[t];
    n && e.group.remove(n);
}
function O(t) {
    return t && (t.pathData || t.d);
}
function P(t, e) {
    return t && t.hasOwnProperty(e);
}
c.extend({
    type: "series.custom",
    dependencies: [
        "grid",
        "polar",
        "geo",
        "singleAxis",
        "calendar"
    ],
    defaultOption: {
        coordinateSystem: "cartesian2d",
        zlevel: 0,
        z: 2,
        legendHoverLink: !0,
        useTransform: !0,
        clip: !1
    },
    getInitialData: function(t, e) {
        return o(this.getSource(), this);
    },
    getDataParams: function(t, e, n) {
        var i = c.prototype.getDataParams.apply(this, arguments);
        return n && (i.info = n.info), i;
    }
});
A.extend({
    type: "custom",
    _data: null,
    render: function(t, e, n, i) {
        var r = this._data, a = t.getData(), o = this.group, s = S(t, a, e, n);
        a.diff(r).add(function(e) {
            I(null, e, s(e, i), t, o, a);
        }).update(function(e, n) {
            I(r.getItemGraphicEl(n), e, s(e, i), t, o, a);
        }).remove(function(t) {
            var e = r.getItemGraphicEl(t);
            e && o.remove(e);
        }).execute();
        var l = t.get("clip", !0) ? h(t.coordinateSystem, !1, t) : null;
        l ? o.setClipPath(l) : o.removeClipPath();
        this._data = a;
    },
    incrementalPrepareRender: function(t, e, n) {
        this.group.removeAll();
        this._data = null;
    },
    incrementalRender: function(t, e, n, i, r) {
        var a = e.getData(), o = S(e, a, n, i);
        function s(t) {
            t.isGroup || (t.incremental = !0, t.useHoverLayer = !0);
        }
        for(var l = t.start; l < t.end; l++){
            I(null, l, o(l, r), e, this.group, a).traverse(s);
        }
    },
    dispose: i.noop,
    filterForExposedEvent: function(t, e, n, i) {
        var r = e.element;
        if (null == r || n.name === r) return !0;
        for(; (n = n.parent) && n !== this.group;)if (n.name === r) return !0;
        return !1;
    }
});
