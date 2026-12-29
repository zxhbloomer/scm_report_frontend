"use strict";
var i = require("./module-27.js"), r = require("./module-68.js"), a = require("./module-433.js"), o = require("./module-102.js"), s = require("./module-140.js"), l = require("./module-219.js");
i({
    target: "Object",
    stat: !0,
    sham: !r
}, {
    getOwnPropertyDescriptors: function(t) {
        for(var e, n, i = o(t), r = s.f, c = a(i), u = {}, A = 0; c.length > A;)void 0 !== (n = r(i, e = c[A++])) && l(u, e, n);
        return u;
    }
});
