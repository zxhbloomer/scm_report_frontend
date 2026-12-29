import * as i from "./zrender-util.js";
var r = i.each, a = i.isString;
function o(t, e) {
    return !!e && e === t.getCalculationInfo("stackedDimension");
}
export const enableDataStack = function(t, e, n) {
    var i, o, s, l, c = (n = n || {}).byIndex, u = n.stackedCoordDimension, A = !(!t || !t.get("stack"));
    if (r(e, function(t, n) {
        a(t) && (e[n] = t = {
            name: t
        });
        A && !t.isExtraCoord && (c || i || !t.ordinalMeta || (i = t), o || "ordinal" === t.type || "time" === t.type || u && u !== t.coordDim || (o = t));
    }), !o || c || i || (c = !0), o) {
        s = "__\0ecstackresult";
        l = "__\0ecstackedover";
        i && (i.createInvertedIndices = !0);
        var h = o.coordDim, d = o.type, f = 0;
        r(e, function(t) {
            t.coordDim === h && f++;
        });
        e.push({
            name: s,
            coordDim: h,
            coordDimIndex: f,
            type: d,
            isExtraCoord: !0,
            isCalculationCoord: !0
        });
        f++;
        e.push({
            name: l,
            coordDim: l,
            coordDimIndex: f,
            type: d,
            isExtraCoord: !0,
            isCalculationCoord: !0
        });
    }
    return {
        stackedDimension: o && o.name,
        stackedByDimension: i && i.name,
        isStackedByIndex: c,
        stackedOverDimension: l,
        stackResultDimension: s
    };
};
export const isDimensionStacked = o;
export const getStackedDimension = function(t, e) {
    return o(t, e) ? t.getCalculationInfo("stackResultDimension") : e;
};
