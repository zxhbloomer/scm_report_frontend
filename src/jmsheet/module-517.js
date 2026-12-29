var i = require("./module-32.js"), r = require("./module-360.js").getDefaultLabel;
function a(t, e) {
    "outside" === t.textPosition && (t.textPosition = e);
}
exports.setLabel = function(t, e, n, o, s, l, c) {
    var u = n.getModel("label"), A = n.getModel("emphasis.label");
    i.setLabelStyle(t, e, u, A, {
        labelFetcher: s,
        labelDataIndex: l,
        defaultText: r(s.getData(), l),
        isRectText: !0,
        autoColor: o
    });
    a(t);
    a(e);
};
