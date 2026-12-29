var i = require("./module-3.js"), r = require("./module-32.js"), a = require("./module-99.js"), o = require("./module-62.js"), s = require("./module-90.js"), l = require("./module-110.js"), c = require("./module-152.js");
function u(t, e, n, i, r) {
    var s = A(n.get("value"), e.axis, e.ecModel, n.get("seriesDataIndices"), {
        precision: n.get("label.precision"),
        formatter: n.get("label.formatter")
    }), l = n.getModel("label"), c = o.normalizeCssArray(l.get("padding") || 0), u = l.getFont(), h = a.getBoundingRect(s, u), d = r.position, f = h.width + c[1] + c[3], p = h.height + c[0] + c[2], g = r.align;
    "right" === g && (d[0] -= f);
    "center" === g && (d[0] -= f / 2);
    var v = r.verticalAlign;
    "bottom" === v && (d[1] -= p);
    "middle" === v && (d[1] -= p / 2);
    (function(t, e, n, i) {
        var r = i.getWidth(), a = i.getHeight();
        t[0] = Math.min(t[0] + e, r) - e;
        t[1] = Math.min(t[1] + n, a) - n;
        t[0] = Math.max(t[0], 0);
        t[1] = Math.max(t[1], 0);
    })(d, f, p, i);
    var m = l.get("backgroundColor");
    m && "auto" !== m || (m = e.get("axisLine.lineStyle.color"));
    t.label = {
        shape: {
            x: 0,
            y: 0,
            width: f,
            height: p,
            r: l.get("borderRadius")
        },
        position: d.slice(),
        style: {
            text: s,
            textFont: u,
            textFill: l.getTextColor(),
            textPosition: "inside",
            textPadding: c,
            fill: m,
            stroke: l.get("borderColor") || "transparent",
            lineWidth: l.get("borderWidth") || 0,
            shadowBlur: l.get("shadowBlur"),
            shadowColor: l.get("shadowColor"),
            shadowOffsetX: l.get("shadowOffsetX"),
            shadowOffsetY: l.get("shadowOffsetY")
        },
        z2: 10
    };
}
function A(t, e, n, r, a) {
    t = e.scale.parse(t);
    var o = e.scale.getLabel(t, {
        precision: a.precision
    }), s = a.formatter;
    if (s) {
        var c = {
            value: l.getAxisRawValue(e, t),
            axisDimension: e.dim,
            axisIndex: e.index,
            seriesData: []
        };
        i.each(r, function(t) {
            var e = n.getSeriesByIndex(t.seriesIndex), i = t.dataIndexInside, r = e && e.getDataParams(i);
            r && c.seriesData.push(r);
        });
        i.isString(s) ? o = s.replace("{value}", o) : i.isFunction(s) && (o = s(c));
    }
    return o;
}
function h(t, e, n) {
    var i = s.create();
    return s.rotate(i, i, n.rotation), s.translate(i, i, n.position), r.applyTransform([
        t.dataToCoord(e),
        (n.labelOffset || 0) + (n.labelDirection || 1) * (n.labelMargin || 0)
    ], i);
}
exports.buildElStyle = function(t) {
    var e, n = t.get("type"), i = t.getModel(n + "Style");
    return "line" === n ? (e = i.getLineStyle()).fill = null : "shadow" === n && ((e = i.getAreaStyle()).stroke = null), e;
};
exports.buildLabelElOption = u;
exports.getValueLabel = A;
exports.getTransformedPosition = h;
exports.buildCartesianSingleLabelElOption = function(t, e, n, i, r, a) {
    var o = c.innerTextLayout(n.rotation, 0, n.labelDirection);
    n.labelMargin = r.get("label.margin");
    u(e, i, r, a, {
        position: h(i.axis, t, n),
        align: o.textAlign,
        verticalAlign: o.textVerticalAlign
    });
};
exports.makeLineShape = function(t, e, n) {
    return {
        x1: t[n = n || 0],
        y1: t[1 - n],
        x2: e[n],
        y2: e[1 - n]
    };
};
exports.makeRectShape = function(t, e, n) {
    return {
        x: t[n = n || 0],
        y: t[1 - n],
        width: e[n],
        height: e[1 - n]
    };
};
exports.makeSectorShape = function(t, e, n, i, r, a) {
    return {
        cx: t,
        cy: e,
        r0: n,
        r: i,
        startAngle: r,
        endAngle: a,
        clockwise: !0
    };
};
