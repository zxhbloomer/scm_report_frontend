"use strict";
var i = require("./module-48.js"), r = require("./module-141.js");
module.exports = !i(function() {
    var t = new Error("a");
    return !("stack" in t) || (Object.defineProperty(t, "stack", r(1, 7)), 7 !== t.stack);
});
