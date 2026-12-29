"use strict";
var i = require("./module-71.js"), r = require("./module-78.js"), a = require("./module-64.js"), o = require("./module-124.js");
module.exports = function() {
    var t = r("Symbol"), e = t && t.prototype, n = e && e.valueOf, s = a("toPrimitive");
    e && !e[s] && o(e, s, function(t) {
        return i(n, this);
    }, {
        arity: 1
    });
};
