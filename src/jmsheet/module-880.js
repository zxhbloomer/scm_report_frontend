"use strict";
var i = require("./module-57.js"), r = require("./module-881.js"), a = String.prototype;
module.exports = function(t) {
    var e = t.repeat;
    return "string" == typeof t || t === a || i(a, t) && e === a.repeat ? r : e;
};
