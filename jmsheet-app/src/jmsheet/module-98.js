"use strict";
var i = require("./module-68.js"), r = require("./module-393.js"), a = require("./module-395.js"), o = require("./module-89.js"), s = require("./module-327.js"), l = TypeError, c = Object.defineProperty, u = Object.getOwnPropertyDescriptor, A = "enumerable", h = "configurable", d = "writable";
exports.f = i ? a ? function(t, e, n) {
    if (o(t), e = s(e), o(n), "function" == typeof t && "prototype" === e && "value" in n && d in n && !n[d]) {
        var i = u(t, e);
        i && i[d] && (t[e] = n.value, n = {
            configurable: h in n ? n[h] : i[h],
            enumerable: A in n ? n[A] : i[A],
            writable: !1
        });
    }
    return c(t, e, n);
} : c : function(t, e, n) {
    if (o(t), e = s(e), o(n), r) try {
        return c(t, e, n);
    } catch (t) {}
    if ("get" in n || "set" in n) throw new l("Accessors not supported");
    return "value" in n && (t[e] = n.value), t;
};
