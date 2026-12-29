"use strict";
var i = require("./module-166.js"), r = require("./module-226.js"), a = require("./module-225.js"), o = require("./module-169.js");
module.exports = function(t) {
    var e = i(this), n = o(t);
    return !(r(e) > n.size) && !1 !== a(e, function(t) {
        if (!n.includes(t)) return !1;
    }, !0);
};
