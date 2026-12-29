var i = require("./module-66.js"), r = require("./module-296.js").onIrrelevantElement, a = require("./module-32.js");
function o(t) {
    return i.create(t);
}
exports.makeRectPanelClipPath = function(t) {
    return t = o(t), function(e, n) {
        return a.clipPointsByRect(e, t);
    };
};
exports.makeLinearBrushOtherExtent = function(t, e) {
    return t = o(t), function(n) {
        var i = null != e ? e : n, r = i ? t.width : t.height, a = i ? t.x : t.y;
        return [
            a,
            a + (r || 0)
        ];
    };
};
exports.makeRectIsTargetByCursor = function(t, e, n) {
    return t = o(t), function(i, a, o) {
        return t.contain(a[0], a[1]) && !r(i, e, n);
    };
};
