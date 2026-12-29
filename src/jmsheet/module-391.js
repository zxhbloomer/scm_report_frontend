"use strict";
var i = require("./module-71.js"), r = require("./module-69.js"), a = require("./module-218.js"), o = require("./module-328.js"), s = require("./module-628.js"), l = require("./module-64.js"), c = TypeError, u = l("toPrimitive");
module.exports = function(t, e) {
    if (!r(t) || a(t)) return t;
    var n, l = o(t, u);
    if (l) {
        if (void 0 === e && (e = "default"), n = i(l, t, e), !r(n) || a(n)) return n;
        throw new c("Can't convert object to primitive value");
    }
    return void 0 === e && (e = "number"), s(t, e);
};
