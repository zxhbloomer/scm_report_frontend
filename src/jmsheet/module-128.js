"use strict";
var i = require("./module-102.js"), r = require("./module-190.js"), a = require("./module-191.js"), o = require("./module-164.js"), s = require("./module-98.js").f, l = require("./module-334.js"), c = require("./module-270.js"), u = require("./module-91.js"), A = require("./module-68.js"), h = "Array Iterator", d = o.set, f = o.getterFor(h);
module.exports = l(Array, "Array", function(t, e) {
    d(this, {
        type: h,
        target: i(t),
        index: 0,
        kind: e
    });
}, function() {
    var t = f(this), e = t.target, n = t.index++;
    if (!e || n >= e.length) return t.target = null, c(void 0, !0);
    switch(t.kind){
        case "keys":
            return c(n, !1);
        case "values":
            return c(e[n], !1);
    }
    return c([
        n,
        e[n]
    ], !1);
}, "values");
var p = a.Arguments = a.Array;
if (r("keys"), r("values"), r("entries"), !u && A && "values" !== p.name) try {
    s(p, "name", {
        value: "values"
    });
} catch (t) {}
