"use strict";
var i = require("./module-27.js"), r = require("./module-78.js"), a = require("./module-139.js"), o = require("./module-71.js"), s = require("./module-53.js"), l = require("./module-48.js"), c = require("./module-67.js"), u = require("./module-218.js"), A = require("./module-146.js"), h = require("./module-640.js"), d = require("./module-187.js"), f = String, p = r("JSON", "stringify"), g = s(/./.exec), v = s("".charAt), m = s("".charCodeAt), y = s("".replace), w = s(1..toString), b = /[\uD800-\uDFFF]/g, x = /^[\uD800-\uDBFF]$/, B = /^[\uDC00-\uDFFF]$/, C = !d || l(function() {
    var t = r("Symbol")("stringify detection");
    return "[null]" !== p([
        t
    ]) || "{}" !== p({
        a: t
    }) || "{}" !== p(Object(t));
}), _ = l(function() {
    return '"\\udf06\\ud834"' !== p("\udf06\ud834") || '"\\udead"' !== p("\udead");
}), S = function(t, e) {
    var n = A(arguments), i = h(e);
    if (c(i) || void 0 !== t && !u(t)) return n[1] = function(t, e) {
        if (c(i) && (e = o(i, this, f(t), e)), !u(e)) return e;
    }, a(p, null, n);
}, k = function(t, e, n) {
    var i = v(n, e - 1), r = v(n, e + 1);
    return g(x, t) && !g(B, r) || g(B, t) && !g(x, i) ? "\\u" + w(m(t, 0), 16) : t;
};
p && i({
    target: "JSON",
    stat: !0,
    arity: 3,
    forced: C || _
}, {
    stringify: function(t, e, n) {
        var i = A(arguments), r = a(C ? S : p, null, i);
        return _ && "string" == typeof r ? y(r, b, k) : r;
    }
});
