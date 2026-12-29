"use strict";
var i = require("./module-124.js");
module.exports = function(t, e, n) {
    for(var r in e)n && n.unsafe && t[r] ? t[r] = e[r] : i(t, r, e[r], n);
    return t;
};
