"use strict";
var i = Object.prototype;
exports.a = function(t) {
    var e = t && t.constructor;
    return t === ("function" == typeof e && e.prototype || i);
};
