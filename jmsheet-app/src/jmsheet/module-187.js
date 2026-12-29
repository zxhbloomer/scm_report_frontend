"use strict";
var i = require("./module-188.js"), r = require("./module-48.js"), a = require("./module-60.js").String;
module.exports = !!Object.getOwnPropertySymbols && !r(function() {
    var t = Symbol("symbol detection");
    return !a(t) || !(Object(t) instanceof Symbol) || !Symbol.sham && i && i < 41;
});
