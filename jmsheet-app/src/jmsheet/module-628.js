"use strict";
var i = require("./module-71.js"), r = require("./module-67.js"), a = require("./module-69.js"), o = TypeError;
module.exports = function(t, e) {
    var n, s;
    if ("string" === e && r(n = t.toString) && !a(s = i(n, t))) return s;
    if (r(n = t.valueOf) && !a(s = i(n, t))) return s;
    if ("string" !== e && r(n = t.toString) && !a(s = i(n, t))) return s;
    throw new o("Can't convert object to primitive value");
};
