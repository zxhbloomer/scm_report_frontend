"use strict";
var i = require("./module-166.js"), r = require("./module-167.js"), a = require("./module-226.js"), o = require("./module-169.js"), s = require("./module-225.js"), l = require("./module-168.js"), c = r.Set, u = r.add, A = r.has;
module.exports = function(t) {
    var e = i(this), n = o(t), r = new c;
    return a(e) > n.size ? l(n.getIterator(), function(t) {
        A(e, t) && u(r, t);
    }) : s(e, function(t) {
        n.includes(t) && u(r, t);
    }), r;
};
