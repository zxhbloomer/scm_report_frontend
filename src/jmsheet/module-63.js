"use strict";
var i = require("./module-60.js"), r = require("./module-54.js");
module.exports = function(t, e) {
    var n = r[t + "Prototype"], a = n && n[e];
    if (a) return a;
    var o = i[t], s = o && o.prototype;
    return s && s[e];
};
