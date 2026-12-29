"use strict";
var i = require("./module-60.js"), r = require("./module-48.js"), a = require("./module-53.js"), o = require("./module-87.js"), s = require("./module-341.js").trim, l = require("./module-272.js"), c = a("".charAt), u = i.parseFloat, A = i.Symbol, h = A && A.iterator, d = 1 / u(l + "-0") != -1 / 0 || h && !r(function() {
    u(Object(h));
});
module.exports = d ? function(t) {
    var e = s(o(t)), n = u(e);
    return 0 === n && "-" === c(e, 0) ? -0 : n;
} : u;
