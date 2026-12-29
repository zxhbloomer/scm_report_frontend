"use strict";
var i = require("./module-78.js"), r = require("./module-53.js"), a = require("./module-265.js"), o = require("./module-266.js"), s = require("./module-89.js"), l = r([].concat);
module.exports = i("Reflect", "ownKeys") || function(t) {
    var e = a.f(s(t)), n = o.f;
    return n ? l(e, n(t)) : e;
};
