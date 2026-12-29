"use strict";
var i = require("./module-411.js").IteratorPrototype, r = require("./module-145.js"), a = require("./module-141.js"), o = require("./module-125.js"), s = require("./module-191.js"), l = function() {
    return this;
};
module.exports = function(t, e, n, c) {
    var u = e + " Iterator";
    return t.prototype = r(i, {
        next: a(+!c, n)
    }), o(t, u, !1, !0), s[u] = l, t;
};
