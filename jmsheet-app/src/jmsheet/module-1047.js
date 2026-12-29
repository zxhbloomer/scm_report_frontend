var i = require("./module-3.js"), r = require("./module-132.js"), a = require("./module-110.js"), o = require("./module-201.js"), s = require("./module-75.js"), l = require("./module-61.js");
l.getLayoutRect;
exports.getLayoutRect = l.getLayoutRect;
var c = require("./module-117.js"), u = c.enableDataStack, A = c.isDimensionStacked, h = c.getStackedDimension, d = require("./module-503.js");
exports.completeDimensions = d;
var f = require("./module-200.js");
exports.createDimensions = f;
var p = require("./module-105.js");
exports.createSymbol = p.createSymbol;
var g = {
    isDimensionStacked: A,
    enableDataStack: u,
    getStackedDimension: h
};
exports.createList = function(t) {
    return r(t.getSource(), t);
};
exports.dataStack = g;
exports.createScale = function(t, e) {
    var n = e;
    s.isInstance(e) || (n = new s(e), i.mixin(n, o));
    var r = a.createScaleByModel(n);
    return r.setExtent(t[0], t[1]), a.niceScaleExtent(r, n), r;
};
exports.mixinAxisModelCommonMethods = function(t) {
    i.mixin(t, o);
};
