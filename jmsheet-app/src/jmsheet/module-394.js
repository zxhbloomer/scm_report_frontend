"use strict";
var i = require("./module-48.js"), r = require("./module-67.js"), a = /#|\.prototype\./, o = function(t, e) {
    var n = l[s(t)];
    return n === u || n !== c && (r(e) ? i(e) : !!e);
}, s = o.normalize = function(t) {
    return String(t).replace(a, ".").toLowerCase();
}, l = o.data = {}, c = o.NATIVE = "N", u = o.POLYFILL = "P";
module.exports = o;
