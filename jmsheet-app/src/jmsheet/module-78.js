"use strict";
var i = require("./module-54.js"), r = require("./module-60.js"), a = require("./module-67.js"), o = function(t) {
    return a(t) ? t : void 0;
};
module.exports = function(t, e) {
    return arguments.length < 2 ? o(i[t]) || o(r[t]) : i[t] && i[t][e] || r[t] && r[t][e];
};
