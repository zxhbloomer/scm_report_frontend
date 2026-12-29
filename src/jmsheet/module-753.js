"use strict";
var i = require("./module-57.js"), r = require("./module-754.js"), a = Array.prototype;
module.exports = function(t) {
    var e = t.splice;
    return t === a || i(a, t) && e === a.splice ? r : e;
};
