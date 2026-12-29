"use strict";
var i = require("./module-123.js"), r = require("./module-792.js"), a = require("./module-793.js"), o = Error.captureStackTrace;
module.exports = function(t, e, n, s) {
    a && (o ? o(t, e) : i(t, "stack", r(n, s)));
};
