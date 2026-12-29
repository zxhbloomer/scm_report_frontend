"use strict";
var i = require("./module-27.js"), r = require("./module-78.js"), a = require("./module-73.js"), o = require("./module-87.js"), s = require("./module-189.js"), l = require("./module-405.js"), c = s("string-to-symbol-registry"), u = s("symbol-to-string-registry");
i({
    target: "Symbol",
    stat: !0,
    forced: !l
}, {
    for: function(t) {
        var e = o(t);
        if (a(c, e)) return c[e];
        var n = r("Symbol")(e);
        return c[e] = n, u[n] = e, n;
    }
});
