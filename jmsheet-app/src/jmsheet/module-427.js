"use strict";
var i = require("./module-144.js"), r = require("./module-73.js"), a = require("./module-57.js"), o = require("./module-714.js");
require("./module-718.js");
var s = Array.prototype, l = {
    DOMTokenList: !0,
    NodeList: !0
};
module.exports = function(t) {
    var e = t.forEach;
    return t === s || a(s, t) && e === s.forEach || r(l, i(t)) ? o : e;
};
