"use strict";
var i = require("./module-89.js"), r = require("./module-69.js"), a = require("./module-129.js");
module.exports = function(t, e) {
    if (i(t), r(e) && e.constructor === t) return e;
    var n = a.f(t);
    return (0, n.resolve)(e), n.promise;
};
