"use strict";
var i = require("./module-53.js"), r = require("./module-143.js"), a = require("./module-87.js"), o = require("./module-108.js"), s = i("".charAt), l = i("".charCodeAt), c = i("".slice), u = function(t) {
    return function(e, n) {
        var i, u, A = a(o(e)), h = r(n), d = A.length;
        return h < 0 || h >= d ? t ? "" : void 0 : (i = l(A, h)) < 55296 || i > 56319 || h + 1 === d || (u = l(A, h + 1)) < 56320 || u > 57343 ? t ? s(A, h) : i : t ? c(A, h, h + 2) : u - 56320 + (i - 55296 << 10) + 65536;
    };
};
module.exports = {
    codeAt: u(!1),
    charAt: u(!0)
};
