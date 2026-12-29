"use strict";
var i = require("./module-53.js"), r = require("./module-48.js"), a = require("./module-67.js"), o = require("./module-144.js"), s = require("./module-78.js"), l = require("./module-399.js"), c = function() {}, u = s("Reflect", "construct"), A = /^\s*(?:class|function)\b/, h = i(A.exec), d = !A.test(c), f = function(t) {
    if (!a(t)) return !1;
    try {
        return u(c, [], t), !0;
    } catch (t) {
        return !1;
    }
}, p = function(t) {
    if (!a(t)) return !1;
    switch(o(t)){
        case "AsyncFunction":
        case "GeneratorFunction":
        case "AsyncGeneratorFunction":
            return !1;
    }
    try {
        return d || !!h(A, l(t));
    } catch (t) {
        return !0;
    }
};
p.sham = !0;
module.exports = !u || r(function() {
    var t;
    return f(f.call) || !f(Object) || !f(function() {
        t = !0;
    }) || t;
}) ? p : f;
