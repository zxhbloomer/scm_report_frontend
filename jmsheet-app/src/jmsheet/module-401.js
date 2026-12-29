"use strict";
var i = require("./module-53.js"), r = require("./module-73.js"), a = require("./module-102.js"), o = require("./module-332.js").indexOf, s = require("./module-223.js"), l = i([].push);
module.exports = function(t, e) {
    var n, i = a(t), c = 0, u = [];
    for(n in i)!r(s, n) && r(i, n) && l(u, n);
    for(; e.length > c;)r(i, n = e[c++]) && (~o(u, n) || l(u, n));
    return u;
};
