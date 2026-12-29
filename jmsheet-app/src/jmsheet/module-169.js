"use strict";
var i = require("./module-85.js"), r = require("./module-89.js"), a = require("./module-71.js"), o = require("./module-143.js"), s = require("./module-768.js"), l = "Invalid size", c = RangeError, u = TypeError, A = Math.max, h = function(t, e) {
    this.set = t;
    this.size = A(e, 0);
    this.has = i(t.has);
    this.keys = i(t.keys);
};
h.prototype = {
    getIterator: function() {
        return s(r(a(this.keys, this.set)));
    },
    includes: function(t) {
        return a(this.has, this.set, t);
    }
};
module.exports = function(t) {
    r(t);
    var e = +t.size;
    if (e != e) throw new u(l);
    var n = o(e);
    if (n < 0) throw new c(l);
    return new h(t, n);
};
