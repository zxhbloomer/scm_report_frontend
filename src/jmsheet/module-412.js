"use strict";
var i = require("./module-48.js");
module.exports = !i(function() {
    function t() {}
    return t.prototype.constructor = null, Object.getPrototypeOf(new t) !== t.prototype;
});
