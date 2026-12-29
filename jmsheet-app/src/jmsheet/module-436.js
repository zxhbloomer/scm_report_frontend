"use strict";
var i = require("./module-27.js"), r = require("./module-60.js"), a = require("./module-342.js"), o = require("./module-48.js"), s = require("./module-123.js"), l = require("./module-147.js"), c = require("./module-273.js"), u = require("./module-67.js"), A = require("./module-69.js"), h = require("./module-186.js"), d = require("./module-125.js"), f = require("./module-98.js").f, p = require("./module-126.js").forEach, g = require("./module-68.js"), v = require("./module-164.js"), m = v.set, y = v.getterFor;
module.exports = function(t, e, n) {
    var v, w = -1 !== t.indexOf("Map"), b = -1 !== t.indexOf("Weak"), x = w ? "set" : "add", B = r[t], C = B && B.prototype, _ = {};
    if (g && u(B) && (b || C.forEach && !o(function() {
        (new B).entries().next();
    }))) {
        var S = (v = e(function(e, n) {
            m(c(e, S), {
                type: t,
                collection: new B
            });
            h(n) || l(n, e[x], {
                that: e,
                AS_ENTRIES: w
            });
        })).prototype, k = y(t);
        p([
            "add",
            "clear",
            "delete",
            "forEach",
            "get",
            "has",
            "set",
            "keys",
            "values",
            "entries"
        ], function(t) {
            var e = "add" === t || "set" === t;
            !(t in C) || b && "clear" === t || s(S, t, function(n, i) {
                var r = k(this).collection;
                if (!e && b && !A(n)) return "get" === t && void 0;
                var a = r[t](0 === n ? 0 : n, i);
                return e ? this : a;
            });
        });
        b || f(S, "size", {
            configurable: !0,
            get: function() {
                return k(this).collection.size;
            }
        });
    } else v = n.getConstructor(e, t, w, x), a.enable();
    return d(v, t, !1, !0), _[t] = v, i({
        global: !0,
        forced: !0
    }, _), b || n.setStrong(v, t, w), v;
};
