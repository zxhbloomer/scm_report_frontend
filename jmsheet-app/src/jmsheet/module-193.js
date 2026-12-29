"use strict";
var i = require("./module-680.js").charAt, r = require("./module-87.js"), a = require("./module-164.js"), o = require("./module-334.js"), s = require("./module-270.js"), l = "String Iterator", c = a.set, u = a.getterFor(l);
o(String, "String", function(t) {
    c(this, {
        type: l,
        string: r(t),
        index: 0
    });
}, function() {
    var t, e = u(this), n = e.string, r = e.index;
    return r >= n.length ? s(void 0, !0) : (t = i(n, r), e.index += t.length, s(t, !1));
});
