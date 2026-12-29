"use strict";
var i = require("./module-57.js"), r = require("./module-869.js"), a = Array.prototype;
module.exports = function(t) {
    var e = t.flat;
    return t === a || i(a, t) && e === a.flat ? r : e;
};
