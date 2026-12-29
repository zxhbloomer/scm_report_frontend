"use strict";
var i = require("./module-48.js"), r = require("./module-69.js"), a = require("./module-113.js"), o = require("./module-765.js"), s = Object.isExtensible, l = i(function() {
    s(1);
});
module.exports = l || o ? function(t) {
    return !!r(t) && (!o || "ArrayBuffer" !== a(t)) && (!s || s(t));
} : s;
