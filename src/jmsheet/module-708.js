"use strict";
var i = require("./module-89.js"), r = require("./module-271.js");
module.exports = function(t, e, n, a) {
    try {
        return a ? e(i(n)[0], n[1]) : e(n);
    } catch (e) {
        r(t, "throw", e);
    }
};
