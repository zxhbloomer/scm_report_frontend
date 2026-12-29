"use strict";
var i = require("./module-323.js"), r = require("./module-88.js"), a = require("./module-209.js");
var o = function(t) {
    var e = [];
    if (null != t) for(var n in Object(t))e.push(n);
    return e;
}, s = Object.prototype.hasOwnProperty;
var l = function(t) {
    if (!Object(r.a)(t)) return o(t);
    var e = Object(a.a)(t), n = [];
    for(var i in t)("constructor" != i || !e && s.call(t, i)) && n.push(i);
    return n;
}, c = require("./module-155.js");
exports.a = function(t) {
    return Object(c.a)(t) ? Object(i.a)(t, !0) : l(t);
};
