"use strict";
var i = require("./module-122.js"), r = require("./module-71.js"), a = require("./module-86.js"), o = require("./module-708.js"), s = require("./module-421.js"), l = require("./module-263.js"), c = require("./module-92.js"), u = require("./module-219.js"), A = require("./module-336.js"), h = require("./module-224.js"), d = Array;
module.exports = function(t) {
    var e = a(t), n = l(this), f = arguments.length, p = f > 1 ? arguments[1] : void 0, g = void 0 !== p;
    g && (p = i(p, f > 2 ? arguments[2] : void 0));
    var v, m, y, w, b, x, B = h(e), C = 0;
    if (!B || this === d && s(B)) for(v = c(e), m = n ? new this(v) : d(v); v > C; C++)x = g ? p(e[C], C) : e[C], u(m, C, x);
    else for(m = n ? new this : [], b = (w = A(e, B)).next; !(y = r(b, w)).done; C++)x = g ? o(w, p, [
        y.value,
        C
    ], !0) : y.value, u(m, C, x);
    return m.length = C, m;
};
