"use strict";
var i = require("./module-68.js"), r = require("./module-142.js"), a = TypeError, o = Object.getOwnPropertyDescriptor, s = i && !function() {
    if (void 0 !== this) return !0;
    try {
        Object.defineProperty([], "length", {
            writable: !1
        }).length = 1;
    } catch (t) {
        return t instanceof TypeError;
    }
}();
module.exports = s ? function(t, e) {
    if (r(t) && !o(t, "length").writable) throw new a("Cannot set read only .length");
    return t.length = e;
} : function(t, e) {
    return t.length = e;
};
