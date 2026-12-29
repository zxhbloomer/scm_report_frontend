"use strict";
var i = require("./module-166.js"), r = require("./module-167.js").add, a = require("./module-343.js"), o = require("./module-169.js"), s = require("./module-168.js");
module.exports = function(t) {
    var e = i(this), n = o(t).getIterator(), l = a(e);
    return s(n, function(t) {
        r(l, t);
    }), l;
};
