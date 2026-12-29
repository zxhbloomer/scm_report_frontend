"use strict";
var i = function(t, e) {
    for(var n = -1, i = Array(t); ++n < t;)i[n] = e(n);
    return i;
}, r = require("./module-251.js"), a = require("./module-133.js"), o = require("./module-208.js"), s = require("./module-314.js"), l = require("./module-322.js"), c = Object.prototype.hasOwnProperty;
exports.a = function(t, e) {
    var n = Object(a.a)(t), u = !n && Object(r.a)(t), A = !n && !u && Object(o.a)(t), h = !n && !u && !A && Object(l.a)(t), d = n || u || A || h, f = d ? i(t.length, String) : [], p = f.length;
    for(var g in t)!e && !c.call(t, g) || d && ("length" == g || A && ("offset" == g || "parent" == g) || h && ("buffer" == g || "byteLength" == g || "byteOffset" == g) || Object(s.a)(g, p)) || f.push(g);
    return f;
};
