"use strict";
var i = require("./module-57.js"), r = require("./module-885.js"), a = String.prototype;
module.exports = function(t) {
    var e = t.startsWith;
    return "string" == typeof t || t === a || i(a, t) && e === a.startsWith ? r : e;
};
