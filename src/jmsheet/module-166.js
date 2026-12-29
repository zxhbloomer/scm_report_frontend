"use strict";
var i = require("./module-162.js"), r = TypeError;
module.exports = function(t) {
    if ("object" == typeof t && "size" in t && "has" in t && "add" in t && "delete" in t && "keys" in t) return t;
    throw new r(i(t) + " is not a set");
};
