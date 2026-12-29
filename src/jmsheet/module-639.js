"use strict";
var i = require("./module-27.js"), r = require("./module-73.js"), a = require("./module-218.js"), o = require("./module-162.js"), s = require("./module-189.js"), l = require("./module-405.js"), c = s("symbol-to-string-registry");
i({
    target: "Symbol",
    stat: !0,
    forced: !l
}, {
    keyFor: function(t) {
        if (!a(t)) throw new TypeError(o(t) + " is not a symbol");
        if (r(c, t)) return c[t];
    }
});
