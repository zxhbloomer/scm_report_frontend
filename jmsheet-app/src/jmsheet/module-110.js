require("./module-51.js").__DEV__;
var i = require("./module-3.js"), r = require("./module-1049.js"), a = require("./module-289.js"), o = require("./module-288.js"), s = require("./module-38.js"), l = require("./module-290.js"), c = l.prepareLayoutBarSeries, u = l.makeColumnLayout, A = l.retrieveColumnLayout, h = require("./module-66.js");
function d(t, e) {
    var n, r, a, o = t.type, l = e.getMin(), h = e.getMax(), d = t.getExtent();
    "ordinal" === o ? n = e.getCategories().length : (r = e.get("boundaryGap"), i.isArray(r) || (r = [
        r || 0,
        r || 0
    ]), "boolean" == typeof r[0] && (r = [
        0,
        0
    ]), r[0] = s.parsePercent(r[0], 1), r[1] = s.parsePercent(r[1], 1), a = d[1] - d[0] || Math.abs(d[0]));
    "dataMin" === l ? l = d[0] : "function" == typeof l && (l = l({
        min: d[0],
        max: d[1]
    }));
    "dataMax" === h ? h = d[1] : "function" == typeof h && (h = h({
        min: d[0],
        max: d[1]
    }));
    var f = null != l, p = null != h;
    null == l && (l = "ordinal" === o ? n ? 0 : NaN : d[0] - r[0] * a);
    null == h && (h = "ordinal" === o ? n ? n - 1 : NaN : d[1] + r[1] * a);
    (null == l || !isFinite(l)) && (l = NaN);
    (null == h || !isFinite(h)) && (h = NaN);
    t.setBlank(i.eqNaN(l) || i.eqNaN(h) || "ordinal" === o && !t.getOrdinalMeta().categories.length);
    e.getNeedCrossZero() && (l > 0 && h > 0 && !f && (l = 0), l < 0 && h < 0 && !p && (h = 0));
    var g = e.ecModel;
    if (g && "time" === o) {
        var v, m = c("bar", g);
        if (i.each(m, function(t) {
            v |= t.getBaseAxis() === e.axis;
        }), v) {
            var y = u(m), w = function(t, e, n, r) {
                var a = n.axis.getExtent(), o = a[1] - a[0], s = A(r, n.axis);
                if (void 0 === s) return {
                    min: t,
                    max: e
                };
                var l = 1 / 0;
                i.each(s, function(t) {
                    l = Math.min(t.offset, l);
                });
                var c = -1 / 0;
                i.each(s, function(t) {
                    c = Math.max(t.offset + t.width, c);
                });
                l = Math.abs(l);
                c = Math.abs(c);
                var u = l + c, h = e - t, d = h / (1 - (l + c) / o) - h;
                return e += d * (c / u), t -= d * (l / u), {
                    min: t,
                    max: e
                };
            }(l, h, e, y);
            l = w.min;
            h = w.max;
        }
    }
    return {
        extent: [
            l,
            h
        ],
        fixMin: f,
        fixMax: p
    };
}
function f(t) {
    var e, n = t.getLabelModel().get("formatter"), i = "category" === t.type ? t.scale.getExtent()[0] : null;
    return "string" == typeof n ? (e = n, n = function(n) {
        return n = t.scale.getLabel(n), e.replace("{value}", null != n ? n : "");
    }) : "function" == typeof n ? function(e, r) {
        return null != i && (r = e - i), n(p(t, e), r);
    } : function(e) {
        return t.scale.getLabel(e);
    };
}
function p(t, e) {
    return "category" === t.type ? t.scale.getLabel(e) : e;
}
function g(t) {
    var e = t.get("interval");
    return null == e ? "auto" : e;
}
require("./module-1050.js");
require("./module-506.js");
exports.getScaleExtent = d;
exports.niceScaleExtent = function(t, e) {
    var n = d(t, e), i = n.extent, r = e.get("splitNumber");
    "log" === t.type && (t.base = e.get("logBase"));
    var a = t.type;
    t.setExtent(i[0], i[1]);
    t.niceExtent({
        splitNumber: r,
        fixMin: n.fixMin,
        fixMax: n.fixMax,
        minInterval: "interval" === a || "time" === a ? e.get("minInterval") : null,
        maxInterval: "interval" === a || "time" === a ? e.get("maxInterval") : null
    });
    var o = e.get("interval");
    null != o && t.setInterval && t.setInterval(o);
};
exports.createScaleByModel = function(t, e) {
    if (e = e || t.get("type")) switch(e){
        case "category":
            return new r(t.getOrdinalMeta ? t.getOrdinalMeta() : t.getCategories(), [
                1 / 0,
                -1 / 0
            ]);
        case "value":
            return new a;
        default:
            return (o.getClass(e) || a).create(t);
    }
};
exports.ifAxisCrossZero = function(t) {
    var e = t.scale.getExtent(), n = e[0], i = e[1];
    return !(n > 0 && i > 0 || n < 0 && i < 0);
};
exports.makeLabelFormatter = f;
exports.getAxisRawValue = p;
exports.estimateLabelUnionRect = function(t) {
    var e = t.model, n = t.scale;
    if (e.get("axisLabel.show") && !n.isBlank()) {
        var i, r, a = "category" === t.type, o = n.getExtent();
        r = a ? n.count() : (i = n.getTicks()).length;
        var s, l, c, u, A, d, p, g, v, m = t.getLabelModel(), y = f(t), w = 1;
        r > 40 && (w = Math.ceil(r / 40));
        for(var b = 0; b < r; b += w){
            var x = y(i ? i[b] : o[0] + b), B = m.getTextRect(x), C = (l = B, c = m.get("rotate") || 0, u = void 0, A = void 0, d = void 0, p = void 0, g = void 0, v = void 0, u = c * Math.PI / 180, A = l.plain(), d = A.width, p = A.height, g = d * Math.abs(Math.cos(u)) + Math.abs(p * Math.sin(u)), v = d * Math.abs(Math.sin(u)) + Math.abs(p * Math.cos(u)), new h(A.x, A.y, g, v));
            s ? s.union(C) : s = C;
        }
        return s;
    }
};
exports.getOptionCategoryInterval = g;
exports.shouldShowAllLabels = function(t) {
    return "category" === t.type && 0 === g(t.getLabelModel());
};
