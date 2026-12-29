"use strict";
var i = require("./module-166.js"), r = require("./module-167.js").has, a = require("./module-226.js"), o = require("./module-169.js"), s = require("./module-225.js"), l = require("./module-168.js"), c = require("./module-271.js");
module.exports = function(t) {
    var e = i(this), n = o(t);
    if (a(e) <= n.size) return !1 !== s(e, function(t) {
        if (n.includes(t)) return !1;
    }, !0);
    var u = n.getIterator();
    return !1 !== l(u, function(t) {
        if (r(e, t)) return c(u, "normal", !1);
    });
};
