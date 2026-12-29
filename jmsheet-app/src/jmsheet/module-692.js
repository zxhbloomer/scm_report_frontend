"use strict";
require("./module-127.js");
var i = require("./module-144.js"), r = require("./module-73.js"), a = require("./module-57.js"), o = require("./module-693.js"), s = Array.prototype, l = {
    DOMTokenList: !0,
    NodeList: !0
};
module.exports = function(t) {
    var e = t.keys;
    return t === s || a(s, t) && e === s.keys || r(l, i(t)) ? o : e;
};
