"use strict";
var i = require("./module-69.js"), r = Math.floor;
module.exports = Number.isInteger || function(t) {
    return !i(t) && isFinite(t) && r(t) === t;
};
