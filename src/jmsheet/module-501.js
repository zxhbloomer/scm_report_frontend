var i = require("./module-281.js");
exports.zrender = i;
var r = require("./module-90.js");
exports.matrix = r;
var a = require("./module-65.js");
exports.vector = a;
var o = require("./module-3.js"), s = require("./module-115.js");
exports.color = s;
var l = require("./module-32.js"), c = require("./module-38.js");
exports.number = c;
var u = require("./module-62.js");
exports.format = u;
var A = require("./module-149.js");
A.throttle;
exports.throttle = A.throttle;
var h = require("./module-1047.js");
exports.helper = h;
var d = require("./module-507.js");
exports.parseGeoJSON = d;
var f = require("./module-104.js");
exports.List = f;
var p = require("./module-75.js");
exports.Model = p;
var g = require("./module-151.js");
exports.Axis = g;
var v = require("./module-74.js");
exports.env = v;
var m = d, y = {};
o.each([
    "map",
    "each",
    "filter",
    "indexOf",
    "inherits",
    "reduce",
    "filter",
    "bind",
    "curry",
    "isArray",
    "isString",
    "isObject",
    "isFunction",
    "extend",
    "defaults",
    "clone",
    "merge"
], function(t) {
    y[t] = o[t];
});
var w = {};
o.each([
    "extendShape",
    "extendPath",
    "makePath",
    "makeImage",
    "mergePath",
    "resizePath",
    "createIcon",
    "setHoverStyle",
    "setLabelStyle",
    "setTextStyle",
    "setText",
    "getFont",
    "updateProps",
    "initProps",
    "getTransform",
    "clipPointsByRect",
    "clipRectByRect",
    "registerShape",
    "getShapeClass",
    "Group",
    "Image",
    "Text",
    "Circle",
    "Sector",
    "Ring",
    "Polygon",
    "Polyline",
    "Rect",
    "Line",
    "BezierCurve",
    "Arc",
    "IncrementalDisplayable",
    "CompoundPath",
    "LinearGradient",
    "RadialGradient",
    "BoundingRect"
], function(t) {
    w[t] = l[t];
});
exports.parseGeoJson = m;
exports.util = y;
exports.graphic = w;
