"use strict";
var i = require("./module-142.js"), r = require("./module-263.js"), a = require("./module-69.js"), o = require("./module-64.js")("species"), s = Array;
module.exports = function(t) {
    var e;
    return i(t) && (e = t.constructor, (r(e) && (e === s || i(e.prototype)) || a(e) && null === (e = e[o])) && (e = void 0)), void 0 === e ? s : e;
};
