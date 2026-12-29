"use strict";
var i = require("./module-57.js"), r = require("./module-952.js"), a = Function.prototype;
module.exports = function(t) {
    var e = t.bind;
    return t === a || i(a, t) && e === a.bind ? r : e;
};
