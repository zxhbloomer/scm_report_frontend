"use strict";
var i, r, a, o = require("./module-48.js"), s = require("./module-67.js"), l = require("./module-69.js"), c = require("./module-145.js"), u = require("./module-192.js"), A = require("./module-124.js"), h = require("./module-64.js"), d = require("./module-91.js"), f = h("iterator"), p = !1;
[].keys && ("next" in (a = [].keys()) ? (r = u(u(a))) !== Object.prototype && (i = r) : p = !0);
!l(i) || o(function() {
    var t = {};
    return i[f].call(t) !== t;
}) ? i = {} : d && (i = c(i));
s(i[f]) || A(i, f, function() {
    return this;
});
module.exports = {
    IteratorPrototype: i,
    BUGGY_SAFARI_ITERATORS: p
};
