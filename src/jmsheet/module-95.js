"use strict";
var i, r = require("./module-207.js"), a = require("./module-76.js").a["__core-js_shared__"], o = (i = /[^.]+$/.exec(a && a.keys && a.keys.IE_PROTO || "")) ? "Symbol(src)_1." + i : "";
var s = function(t) {
    return !!o && o in t;
}, l = require("./module-88.js"), c = require("./module-137.js"), u = /^\[object .+?Constructor\]$/, A = Function.prototype, h = Object.prototype, d = A.toString, f = h.hasOwnProperty, p = RegExp("^" + d.call(f).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
var g = function(t) {
    return !(!Object(l.a)(t) || s(t)) && (Object(r.a)(t) ? p : u).test(Object(c.a)(t));
};
var v = function(t, e) {
    return null == t ? void 0 : t[e];
};
exports.a = function(t, e) {
    var n = v(t, e);
    return g(n) ? n : void 0;
};
