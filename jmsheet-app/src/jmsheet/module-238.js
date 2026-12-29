var i = require("./module-3.js"), r = i.each, a = i.createHashMap, o = (i.assert, require("./module-51.js").__DEV__, a([
    "tooltip",
    "label",
    "itemName",
    "itemId",
    "seriesName"
]));
function s(t, e) {
    return t.hasOwnProperty(e) || (t[e] = []), t[e];
}
exports.OTHER_DIMENSIONS = o;
exports.summarizeDimensions = function(t) {
    var e = {}, n = e.encode = {}, i = a(), l = [], c = [], u = e.userOutput = {
        dimensionNames: t.dimensions.slice(),
        encode: {}
    };
    r(t.dimensions, function(e) {
        var r, a = t.getDimensionInfo(e), A = a.coordDim;
        if (A) {
            var h = a.coordDimIndex;
            s(n, A)[h] = e;
            a.isExtraCoord || (i.set(A, 1), "ordinal" !== (r = a.type) && "time" !== r && (l[0] = e), s(u.encode, A)[h] = a.index);
            a.defaultTooltip && c.push(e);
        }
        o.each(function(t, e) {
            var i = s(n, e), r = a.otherDims[e];
            null != r && !1 !== r && (i[r] = a.name);
        });
    });
    var A = [], h = {};
    i.each(function(t, e) {
        var i = n[e];
        h[e] = i[0];
        A = A.concat(i);
    });
    e.dataDimsOnCoord = A;
    e.encodeFirstDimNotExtra = h;
    var d = n.label;
    d && d.length && (l = d.slice());
    var f = n.tooltip;
    return f && f.length ? c = f.slice() : c.length || (c = l.slice()), n.defaultedLabel = l, n.defaultedTooltip = c, e;
};
exports.getDimensionTypeByAxis = function(t) {
    return "category" === t ? "ordinal" : "time" === t ? "time" : "float";
};
