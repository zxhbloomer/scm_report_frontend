"use strict";
var i = require("./module-85.js"), r = TypeError, a = function(t) {
    var e, n;
    this.promise = new t(function(t, i) {
        if (void 0 !== e || void 0 !== n) throw new r("Bad Promise constructor");
        e = t;
        n = i;
    });
    this.resolve = i(e);
    this.reject = i(n);
};
module.exports.f = function(t) {
    return new a(t);
};
