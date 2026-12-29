"use strict";
var i = require("./module-78.js"), r = require("./module-267.js"), a = require("./module-64.js"), o = require("./module-68.js"), s = a("species");
module.exports = function(t) {
    var e = i(t);
    o && e && !e[s] && r(e, s, {
        configurable: !0,
        get: function() {
            return this;
        }
    });
};
