"use strict";
var i = require("./module-111.js"), r = require("./module-93.js");
var a = function(t) {
    return Object(r.a)(t) && "[object Arguments]" == Object(i.a)(t);
}, o = Object.prototype, s = o.hasOwnProperty, l = o.propertyIsEnumerable, c = a(function() {
    return arguments;
}()) ? a : function(t) {
    return Object(r.a)(t) && s.call(t, "callee") && !l.call(t, "callee");
};
exports.a = c;
