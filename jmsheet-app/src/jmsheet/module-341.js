"use strict";
var i = require("./module-53.js"), r = require("./module-108.js"), a = require("./module-87.js"), o = require("./module-272.js"), s = i("".replace), l = RegExp("^[" + o + "]+"), c = RegExp("(^|[^" + o + "])[" + o + "]+$"), u = function(t) {
    return function(e) {
        var n = a(r(e));
        return 1 & t && (n = s(n, l, "")), 2 & t && (n = s(n, c, "$1")), n;
    };
};
module.exports = {
    start: u(1),
    end: u(2),
    trim: u(3)
};
