import * as dep117 from "./echarts-data-stack.js";
import * as dep3 from "./zrender-util.js";
var i = dep117.isDimensionStacked, r = dep3.map;
export const prepareDataCoordInfo = function(t, e, n) {
    var a, o = t.getBaseAxis(), s = t.getOtherAxis(o), l = function(t, e) {
        var n = 0, i = t.scale.getExtent();
        "start" === e ? n = i[0] : "end" === e ? n = i[1] : i[0] > 0 ? n = i[0] : i[1] < 0 && (n = i[1]);
        return n;
    }(s, n), c = o.dim, u = s.dim, A = e.mapDimension(u), h = e.mapDimension(c), d = "x" === u || "radius" === u ? 1 : 0, f = r(t.dimensions, function(t) {
        return e.mapDimension(t);
    }), p = e.getCalculationInfo("stackResultDimension");
    return (a |= i(e, f[0])) && (f[0] = p), (a |= i(e, f[1])) && (f[1] = p), {
        dataDimsForPoint: f,
        valueStart: l,
        valueAxisDim: u,
        baseAxisDim: c,
        stacked: !!a,
        valueDim: A,
        baseDim: h,
        baseDataOffset: d,
        stackedOverDimension: e.getCalculationInfo("stackedOverDimension")
    };
};
export const getStackedOnPoint = function(t, e, n, i) {
    var r = NaN;
    t.stacked && (r = n.get(n.getCalculationInfo("stackedOverDimension"), i));
    isNaN(r) && (r = t.valueStart);
    var a = t.baseDataOffset, o = [];
    return o[a] = n.get(t.baseDim, i), o[1 - a] = r, e.dataToPoint(o);
};
