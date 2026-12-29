"use strict";
var i = require("./module-27.js"), r = require("./module-71.js"), a = require("./module-69.js"), o = require("./module-89.js"), s = require("./module-1000.js"), l = require("./module-140.js"), c = require("./module-192.js");
i({
    target: "Reflect",
    stat: !0
}, {
    get: function t(e, n) {
        var i, u, A = arguments.length < 3 ? e : arguments[2];
        return o(e) === A ? e[n] : (i = l.f(e, n)) ? s(i) ? i.value : void 0 === i.get ? void 0 : r(i.get, A) : a(u = c(e)) ? t(u, n, A) : void 0;
    }
});
