"use strict";
var i = require("./module-27.js"), r = require("./module-142.js"), a = require("./module-263.js"), o = require("./module-69.js"), s = require("./module-222.js"), l = require("./module-92.js"), c = require("./module-102.js"), u = require("./module-219.js"), A = require("./module-64.js"), h = require("./module-220.js"), d = require("./module-146.js"), f = h("slice"), p = A("species"), g = Array, v = Math.max;
i({
    target: "Array",
    proto: !0,
    forced: !f
}, {
    slice: function(t, e) {
        var n, i, A, h = c(this), f = l(h), m = s(t, f), y = s(void 0 === e ? f : e, f);
        if (r(h) && (n = h.constructor, (a(n) && (n === g || r(n.prototype)) || o(n) && null === (n = n[p])) && (n = void 0), n === g || void 0 === n)) return d(h, m, y);
        for(i = new (void 0 === n ? g : n)(v(y - m, 0)), A = 0; m < y; m++, A++)m in h && u(i, A, h[m]);
        return i.length = A, i;
    }
});
