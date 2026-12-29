"use strict";
var i = require("./module-53.js"), r = require("./module-260.js"), a = require("./module-87.js"), o = require("./module-456.js"), s = require("./module-108.js"), l = i(o), c = i("".slice), u = Math.ceil, A = function(t) {
    return function(e, n, i) {
        var o, A, h = a(s(e)), d = r(n), f = h.length, p = void 0 === i ? " " : a(i);
        return d <= f || "" === p ? h : ((A = l(p, u((o = d - f) / p.length))).length > o && (A = c(A, 0, o)), t ? h + A : A + h);
    };
};
module.exports = {
    start: A(!1),
    end: A(!0)
};
