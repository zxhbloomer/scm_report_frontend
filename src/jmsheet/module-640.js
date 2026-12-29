"use strict";
var i = require("./module-53.js"), r = require("./module-142.js"), a = require("./module-67.js"), o = require("./module-113.js"), s = require("./module-87.js"), l = i([].push);
module.exports = function(t) {
    if (a(t)) return t;
    if (r(t)) {
        for(var e = t.length, n = [], i = 0; i < e; i++){
            var c = t[i];
            "string" == typeof c ? l(n, c) : "number" != typeof c && "Number" !== o(c) && "String" !== o(c) || l(n, s(c));
        }
        var u = n.length, A = !0;
        return function(t, e) {
            if (A) return A = !1, e;
            if (r(this)) return e;
            for(var i = 0; i < u; i++)if (n[i] === t) return e;
        };
    }
};
