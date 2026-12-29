"use strict";
var i = require("./module-57.js"), r = require("./module-844.js"), a = require("./module-846.js"), o = Array.prototype, s = String.prototype;
module.exports = function(t) {
    var e = t.includes;
    return t === o || i(o, t) && e === o.includes ? r : "string" == typeof t || t === s || i(s, t) && e === s.includes ? a : e;
};
