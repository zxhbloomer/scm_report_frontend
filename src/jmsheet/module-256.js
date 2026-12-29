"use strict";
var i = require("./module-53.js"), r = require("./module-48.js"), a = require("./module-113.js"), o = Object, s = i("".split);
module.exports = r(function() {
    return !o("z").propertyIsEnumerable(0);
}) ? function(t) {
    return "String" === a(t) ? s(t, "") : o(t);
} : o;
