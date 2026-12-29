"use strict";
var i = require("./module-60.js"), r = require("./module-189.js"), a = require("./module-73.js"), o = require("./module-258.js"), s = require("./module-187.js"), l = require("./module-392.js"), c = i.Symbol, u = r("wks"), A = l ? c.for || c : c && c.withoutSetter || o;
module.exports = function(t) {
    return a(u, t) || (u[t] = s && a(c, t) ? c[t] : A("Symbol." + t)), u[t];
};
