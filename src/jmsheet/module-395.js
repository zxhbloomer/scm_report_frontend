"use strict";
var i = require("./module-68.js"), r = require("./module-48.js");
module.exports = i && r(function() {
    return 42 !== Object.defineProperty(function() {}, "prototype", {
        value: 42,
        writable: !1
    }).prototype;
});
