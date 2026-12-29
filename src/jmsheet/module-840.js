"use strict";
var i = require("./module-53.js"), r = require("./module-48.js"), a = require("./module-841.js").start, o = RangeError, s = isFinite, l = Math.abs, c = Date.prototype, u = c.toISOString, A = i(c.getTime), h = i(c.getUTCDate), d = i(c.getUTCFullYear), f = i(c.getUTCHours), p = i(c.getUTCMilliseconds), g = i(c.getUTCMinutes), v = i(c.getUTCMonth), m = i(c.getUTCSeconds);
module.exports = r(function() {
    return "0385-07-25T07:06:39.999Z" !== u.call(new Date(-50000000000001));
}) || !r(function() {
    u.call(new Date(NaN));
}) ? function() {
    if (!s(A(this))) throw new o("Invalid time value");
    var t = this, e = d(t), n = p(t), i = e < 0 ? "-" : e > 9999 ? "+" : "";
    return i + a(l(e), i ? 6 : 4, 0) + "-" + a(v(t) + 1, 2, 0) + "-" + a(h(t), 2, 0) + "T" + a(f(t), 2, 0) + ":" + a(g(t), 2, 0) + ":" + a(m(t), 2, 0) + "." + a(n, 3, 0) + "Z";
} : u;
