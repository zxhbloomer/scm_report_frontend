var i = require("./module-3.js"), r = i.createHashMap, a = i.isTypedArray, o = require("./module-130.js").enableClassCheck, s = require("./module-237.js"), l = s.SOURCE_FORMAT_ORIGINAL, c = s.SERIES_LAYOUT_BY_COLUMN, u = s.SOURCE_FORMAT_UNKNOWN, A = s.SOURCE_FORMAT_TYPED_ARRAY, h = s.SOURCE_FORMAT_KEYED_COLUMNS;
function d(t) {
    this.fromDataset = t.fromDataset;
    this.data = t.data || (t.sourceFormat === h ? {} : []);
    this.sourceFormat = t.sourceFormat || u;
    this.seriesLayoutBy = t.seriesLayoutBy || c;
    this.dimensionsDefine = t.dimensionsDefine;
    this.encodeDefine = t.encodeDefine && r(t.encodeDefine);
    this.startIndex = t.startIndex || 0;
    this.dimensionsDetectCount = t.dimensionsDetectCount;
}
d.seriesDataToSource = function(t) {
    return new d({
        data: t,
        sourceFormat: a(t) ? A : l,
        fromDataset: !1
    });
};
o(d);
var f = d;
module.exports = f;
