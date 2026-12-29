"use strict";
var i = require("./module-135.js"), r = Object.prototype, a = r.hasOwnProperty, o = r.toString, s = i.a ? i.a.toStringTag : void 0;
var l = function(t) {
    var e = a.call(t, s), n = t[s];
    try {
        t[s] = void 0;
        var i = !0;
    } catch (t) {}
    var r = o.call(t);
    return i && (e ? t[s] = n : delete t[s]), r;
}, c = Object.prototype.toString;
var u = function(t) {
    return c.call(t);
}, A = i.a ? i.a.toStringTag : void 0;
exports.a = function(t) {
    return null == t ? void 0 === t ? "[object Undefined]" : "[object Null]" : A && A in Object(t) ? l(t) : u(t);
};
