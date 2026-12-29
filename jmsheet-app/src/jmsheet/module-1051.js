var i = require("./module-3.js"), r = require("./module-99.js"), a = require("./module-47.js").makeInner, o = require("./module-110.js"), s = o.makeLabelFormatter, l = o.getOptionCategoryInterval, c = o.shouldShowAllLabels, u = a();
function A(t, e) {
    var n, r, a = h(t, "labels"), o = l(e), s = d(a, o);
    return s || (i.isFunction(o) ? n = g(t, o) : (r = "auto" === o ? function(t) {
        var e = u(t).autoInterval;
        return null != e ? e : u(t).autoInterval = t.calculateCategoryInterval();
    }(t) : o, n = p(t, r)), f(a, o, {
        labels: n,
        labelCategoryInterval: r
    }));
}
function h(t, e) {
    return u(t)[e] || (u(t)[e] = []);
}
function d(t, e) {
    for(var n = 0; n < t.length; n++)if (t[n].key === e) return t[n].value;
}
function f(t, e, n) {
    return t.push({
        key: e,
        value: n
    }), n;
}
function p(t, e, n) {
    var i = s(t), r = t.scale, a = r.getExtent(), o = t.getLabelModel(), l = [], u = Math.max((e || 0) + 1, 1), A = a[0], h = r.count();
    0 !== A && u > 1 && h / u > 2 && (A = Math.round(Math.ceil(A / u) * u));
    var d = c(t), f = o.get("showMinLabel") || d, p = o.get("showMaxLabel") || d;
    f && A !== a[0] && v(a[0]);
    for(var g = A; g <= a[1]; g += u)v(g);
    function v(t) {
        l.push(n ? t : {
            formattedLabel: i(t),
            rawLabel: r.getLabel(t),
            tickValue: t
        });
    }
    return p && g - u !== a[1] && v(a[1]), l;
}
function g(t, e, n) {
    var r = t.scale, a = s(t), o = [];
    return i.each(r.getTicks(), function(t) {
        var i = r.getLabel(t);
        e(t, i) && o.push(n ? t : {
            formattedLabel: a(t),
            rawLabel: i,
            tickValue: t
        });
    }), o;
}
exports.createAxisLabels = function(t) {
    return "category" === t.type ? function(t) {
        var e = t.getLabelModel(), n = A(t, e);
        return !e.get("show") || t.scale.isBlank() ? {
            labels: [],
            labelCategoryInterval: n.labelCategoryInterval
        } : n;
    }(t) : function(t) {
        var e = t.scale.getTicks(), n = s(t);
        return {
            labels: i.map(e, function(e, i) {
                return {
                    formattedLabel: n(e, i),
                    rawLabel: t.scale.getLabel(e),
                    tickValue: e
                };
            })
        };
    }(t);
};
exports.createAxisTicks = function(t, e) {
    return "category" === t.type ? function(t, e) {
        var n, r, a = h(t, "ticks"), o = l(e), s = d(a, o);
        if (s) return s;
        e.get("show") && !t.scale.isBlank() || (n = []);
        if (i.isFunction(o)) n = g(t, o, !0);
        else if ("auto" === o) {
            var c = A(t, t.getLabelModel());
            r = c.labelCategoryInterval;
            n = i.map(c.labels, function(t) {
                return t.tickValue;
            });
        } else n = p(t, r = o, !0);
        return f(a, o, {
            ticks: n,
            tickCategoryInterval: r
        });
    }(t, e) : {
        ticks: t.scale.getTicks()
    };
};
exports.calculateCategoryInterval = function(t) {
    var e = function(t) {
        var e = t.getLabelModel();
        return {
            axisRotate: t.getRotate ? t.getRotate() : t.isHorizontal && !t.isHorizontal() ? 90 : 0,
            labelRotate: e.get("rotate") || 0,
            font: e.getFont()
        };
    }(t), n = s(t), i = (e.axisRotate - e.labelRotate) / 180 * Math.PI, a = t.scale, o = a.getExtent(), l = a.count();
    if (o[1] - o[0] < 1) return 0;
    var c = 1;
    l > 40 && (c = Math.max(1, Math.floor(l / 40)));
    for(var A = o[0], h = t.dataToCoord(A + 1) - t.dataToCoord(A), d = Math.abs(h * Math.cos(i)), f = Math.abs(h * Math.sin(i)), p = 0, g = 0; A <= o[1]; A += c){
        var v, m, y = r.getBoundingRect(n(A), e.font, "center", "top");
        v = 1.3 * y.width;
        m = 1.3 * y.height;
        p = Math.max(p, v, 7);
        g = Math.max(g, m, 7);
    }
    var w = p / d, b = g / f;
    isNaN(w) && (w = 1 / 0);
    isNaN(b) && (b = 1 / 0);
    var x = Math.max(0, Math.floor(Math.min(w, b))), B = u(t.model), C = t.getExtent(), _ = B.lastAutoInterval, S = B.lastTickCount;
    return null != _ && null != S && Math.abs(_ - x) <= 1 && Math.abs(S - l) <= 1 && _ > x && B.axisExtend0 === C[0] && B.axisExtend1 === C[1] ? x = _ : (B.lastTickCount = l, B.lastAutoInterval = x, B.axisExtend0 = C[0], B.axisExtend1 = C[1]), x;
};
