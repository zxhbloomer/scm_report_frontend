import * as i from "./zrender-util.js";
import * as r from "./echarts-number-util.js";
import * as dep117 from "./echarts-data-stack.js";
var a = dep117.isDimensionStacked, o = i.indexOf;
function s(t, e, n, i, o, s) {
    var l = [], c = a(e, i) ? e.getCalculationInfo("stackResultDimension") : i, u = A(e, c, t), h = e.indicesOfNearest(c, u)[0];
    l[o] = e.get(n, h);
    l[s] = e.get(c, h);
    var d = e.get(i, h), f = r.getPrecision(e.get(i, h));
    return (f = Math.min(f, 20)) >= 0 && (l[s] = +l[s].toFixed(f)), [
        l,
        d
    ];
}
var l = i.curry, c = {
    min: l(s, "min"),
    max: l(s, "max"),
    average: l(s, "average")
};
function u(t, e, n, i) {
    var r = {};
    return null != t.valueIndex || null != t.valueDim ? (r.valueDataDim = null != t.valueIndex ? e.getDimension(t.valueIndex) : t.valueDim, r.valueAxis = n.getAxis(function(t, e) {
        var n = t.getData(), i = n.dimensions;
        e = n.getDimension(e);
        for(var r = 0; r < i.length; r++){
            var a = n.getDimensionInfo(i[r]);
            if (a.name === e) return a.coordDim;
        }
    }(i, r.valueDataDim)), r.baseAxis = n.getOtherAxis(r.valueAxis), r.baseDataDim = e.mapDimension(r.baseAxis.dim)) : (r.baseAxis = i.getBaseAxis(), r.valueAxis = n.getOtherAxis(r.baseAxis), r.baseDataDim = e.mapDimension(r.baseAxis.dim), r.valueDataDim = e.mapDimension(r.valueAxis.dim)), r;
}
function A(t, e, n) {
    if ("average" === n) {
        var i = 0, r = 0;
        return t.each(e, function(t, e) {
            isNaN(t) || (i += t, r++);
        }), i / r;
    }
    return "median" === n ? t.getMedian(e) : t.getDataExtent(e, !0)["max" === n ? 1 : 0];
}
export const dataTransform = function(t, e) {
    var n = t.getData(), r = t.coordinateSystem;
    if (e && !function(t) {
        return !isNaN(parseFloat(t.x)) && !isNaN(parseFloat(t.y));
    }(e) && !i.isArray(e.coord) && r) {
        var a = r.dimensions, s = u(e, n, r, t);
        if ((e = i.clone(e)).type && c[e.type] && s.baseAxis && s.valueAxis) {
            var l = o(a, s.baseAxis.dim), h = o(a, s.valueAxis.dim), d = c[e.type](n, s.baseDataDim, s.valueDataDim, l, h);
            e.coord = d[0];
            e.value = d[1];
        } else {
            for(var f = [
                null != e.xAxis ? e.xAxis : e.radiusAxis,
                null != e.yAxis ? e.yAxis : e.angleAxis
            ], p = 0; p < 2; p++)c[f[p]] && (f[p] = A(n, n.mapDimension(a[p]), f[p]));
            e.coord = f;
        }
    }
    return e;
};
export const getAxisInfo = u;
export const dataFilter = function(t, e) {
    return !(t && t.containData && e.coord && !function(t) {
        return !(isNaN(parseFloat(t.x)) && isNaN(parseFloat(t.y)));
    }(e)) || t.containData(e.coord);
};
export const dimValueGetter = function(t, e, n, i) {
    return i < 2 ? t.coord && t.coord[i] : t.value;
};
export const numCalculate = A;
