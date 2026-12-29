"use strict";
var i = require("./module-73.js"), r = require("./module-433.js"), a = require("./module-140.js"), o = require("./module-98.js");
module.exports = function(t, e, n) {
    for(var s = r(e), l = o.f, c = a.f, u = 0; u < s.length; u++){
        var A = s[u];
        i(t, A) || n && i(n, A) || l(t, A, c(e, A));
    }
};
