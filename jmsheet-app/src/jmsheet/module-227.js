"use strict";
var i = require("./module-60.js"), r = require("./module-195.js"), a = require("./module-67.js"), o = require("./module-394.js"), s = require("./module-399.js"), l = require("./module-64.js"), c = require("./module-344.js"), u = require("./module-91.js"), A = require("./module-188.js"), h = r && r.prototype, d = l("species"), f = !1, p = a(i.PromiseRejectionEvent), g = o("Promise", function() {
    var t = s(r), e = t !== String(r);
    if (!e && 66 === A) return !0;
    if (u && (!h.catch || !h.finally)) return !0;
    if (!A || A < 51 || !/native code/.test(t)) {
        var n = new r(function(t) {
            t(1);
        }), i = function(t) {
            t(function() {}, function() {});
        };
        if ((n.constructor = {})[d] = i, !(f = n.then(function() {}) instanceof i)) return !0;
    }
    return !(e || "BROWSER" !== c && "DENO" !== c || p);
});
module.exports = {
    CONSTRUCTOR: g,
    REJECTION_EVENT: p,
    SUBCLASSING: f
};
