"use strict";
var i = require("./module-166.js"), r = require("./module-167.js"), a = require("./module-343.js"), o = require("./module-226.js"), s = require("./module-169.js"), l = require("./module-225.js"), c = require("./module-168.js"), u = r.has, A = r.remove;
module.exports = function(t) {
    var e = i(this), n = s(t), r = a(e);
    return o(e) <= n.size ? l(e, function(t) {
        n.includes(t) && A(r, t);
    }) : c(n.getIterator(), function(t) {
        u(e, t) && A(r, t);
    }), r;
};
