"use strict";
var i = require("./module-68.js"), r = require("./module-48.js"), a = require("./module-329.js");
module.exports = !i && !r(function() {
    return 7 !== Object.defineProperty(a("div"), "a", {
        get: function() {
            return 7;
        }
    }).a;
});
