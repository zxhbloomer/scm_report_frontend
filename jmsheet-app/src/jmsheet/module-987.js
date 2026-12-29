"use strict";
var i, r = require("./module-27.js"), a = require("./module-217.js"), o = require("./module-140.js").f, s = require("./module-260.js"), l = require("./module-87.js"), c = require("./module-347.js"), u = require("./module-108.js"), A = require("./module-348.js"), h = require("./module-91.js"), d = a("".slice), f = Math.min, p = A("endsWith");
r({
    target: "String",
    proto: !0,
    forced: !!(h || p || (i = o(String.prototype, "endsWith"), !i || i.writable)) && !p
}, {
    endsWith: function(t) {
        var e = l(u(this));
        c(t);
        var n = arguments.length > 1 ? arguments[1] : void 0, i = e.length, r = void 0 === n ? i : f(s(n), i), a = l(t);
        return d(e, r - a.length, r) === a;
    }
});
