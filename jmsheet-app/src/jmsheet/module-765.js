"use strict";
var i = require("./module-48.js");
module.exports = i(function() {
    if ("function" == typeof ArrayBuffer) {
        var t = new ArrayBuffer(8);
        Object.isExtensible(t) && Object.defineProperty(t, "a", {
            value: 8
        });
    }
});
