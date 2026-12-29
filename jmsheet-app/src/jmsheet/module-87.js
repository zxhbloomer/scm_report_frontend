"use strict";
var i = require("./module-144.js"), r = String;
module.exports = function(t) {
    if ("Symbol" === i(t)) throw new TypeError("Cannot convert a Symbol value to a string");
    return r(t);
};
