"use strict";
var i = require("./module-330.js"), r = require("./module-98.js").f, a = require("./module-123.js"), o = require("./module-73.js"), s = require("./module-636.js"), l = require("./module-64.js")("toStringTag");
module.exports = function(t, e, n, c) {
    var u = n ? t : t && t.prototype;
    u && (o(u, l) || r(u, l, {
        configurable: !0,
        value: e
    }), c && !i && a(u, "toString", s));
};
