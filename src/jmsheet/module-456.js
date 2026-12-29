"use strict";
var i = require("./module-143.js"), r = require("./module-87.js"), a = require("./module-108.js"), o = RangeError;
module.exports = function(t) {
    var e = r(a(this)), n = "", s = i(t);
    if (s < 0 || s === 1 / 0) throw new o("Wrong number of repetitions");
    for(; s > 0; (s >>>= 1) && (e += e))1 & s && (n += e);
    return n;
};
