"use strict";
var i = require("./module-166.js"), r = require("./module-167.js"), a = require("./module-343.js"), o = require("./module-169.js"), s = require("./module-168.js"), l = r.add, c = r.has, u = r.remove;
module.exports = function(t) {
    var e = i(this), n = o(t).getIterator(), r = a(e);
    return s(n, function(t) {
        c(e, t) ? u(r, t) : l(r, t);
    }), r;
};
