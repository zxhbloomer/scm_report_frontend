"use strict";
var i = require("./module-139.js"), r = require("./module-102.js"), a = require("./module-143.js"), o = require("./module-92.js"), s = require("./module-165.js"), l = Math.min, c = [].lastIndexOf, u = !!c && 1 / [
    1
].lastIndexOf(1, -0) < 0, A = s("lastIndexOf"), h = u || !A;
module.exports = h ? function(t) {
    if (u) return i(c, this, arguments) || 0;
    var e = r(this), n = o(e);
    if (0 === n) return -1;
    var s = n - 1;
    for(arguments.length > 1 && (s = l(s, a(arguments[1]))), s < 0 && (s = n + s); s >= 0; s--)if (s in e && e[s] === t) return s || 0;
    return -1;
} : c;
