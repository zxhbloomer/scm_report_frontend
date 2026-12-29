"use strict";
var i = require("./module-57.js"), r = require("./module-986.js"), a = String.prototype;
module.exports = function(t) {
    var e = t.endsWith;
    return "string" == typeof t || t === a || i(a, t) && e === a.endsWith ? r : e;
};
