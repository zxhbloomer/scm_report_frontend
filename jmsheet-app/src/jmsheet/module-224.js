"use strict";
var i = require("./module-144.js"), r = require("./module-328.js"), a = require("./module-186.js"), o = require("./module-191.js"), s = require("./module-64.js")("iterator");
module.exports = function(t) {
    if (!a(t)) return r(t, s) || r(t, "@@iterator") || o[i(t)];
};
