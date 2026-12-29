"use strict";
var i = require("./module-68.js"), r = require("./module-53.js"), a = require("./module-71.js"), o = require("./module-48.js"), s = require("./module-221.js"), l = require("./module-266.js"), c = require("./module-255.js"), u = require("./module-86.js"), A = require("./module-256.js"), h = Object.assign, d = Object.defineProperty, f = r([].concat);
module.exports = !h || o(function() {
    if (i && 1 !== h({
        b: 1
    }, h(d({}, "a", {
        enumerable: !0,
        get: function() {
            d(this, "b", {
                value: 3,
                enumerable: !1
            });
        }
    }), {
        b: 2
    })).b) return !0;
    var t = {}, e = {}, n = Symbol("assign detection"), r = "abcdefghijklmnopqrst";
    return t[n] = 7, r.split("").forEach(function(t) {
        e[t] = t;
    }), 7 !== h({}, t)[n] || s(h({}, e)).join("") !== r;
}) ? function(t, e) {
    for(var n = u(t), r = arguments.length, o = 1, h = l.f, d = c.f; r > o;)for(var p, g = A(arguments[o++]), v = h ? f(s(g), h(g)) : s(g), m = v.length, y = 0; m > y;)p = v[y++], i && !a(d, g, p) || (n[p] = g[p]);
    return n;
} : h;
