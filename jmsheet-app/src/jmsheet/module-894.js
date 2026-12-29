"use strict";
var i = require("./module-85.js"), r = require("./module-86.js"), a = require("./module-256.js"), o = require("./module-92.js"), s = TypeError, l = "Reduce of empty array with no initial value", c = function(t) {
    return function(e, n, c, u) {
        var A = r(e), h = a(A), d = o(A);
        if (i(n), 0 === d && c < 2) throw new s(l);
        var f = t ? d - 1 : 0, p = t ? -1 : 1;
        if (c < 2) for(;;){
            if (f in h) {
                u = h[f];
                f += p;
                break;
            }
            if (f += p, t ? f < 0 : d <= f) throw new s(l);
        }
        for(; t ? f >= 0 : d > f; f += p)f in h && (u = n(u, h[f], f, A));
        return u;
    };
};
module.exports = {
    left: c(!1),
    right: c(!0)
};
