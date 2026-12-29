"use strict";
var i, r = require("./module-60.js"), a = require("./module-139.js"), o = require("./module-67.js"), s = require("./module-344.js"), l = require("./module-121.js"), c = require("./module-146.js"), u = require("./module-345.js"), A = r.Function, h = /MSIE .\./.test(l) || "BUN" === s && ((i = r.Bun.version.split(".")).length < 3 || "0" === i[0] && (i[1] < 3 || "3" === i[1] && "0" === i[2]));
module.exports = function(t, e) {
    var n = e ? 2 : 1;
    return h ? function(i, r) {
        var s = u(arguments.length, 1) > n, l = o(i) ? i : A(i), h = s ? c(arguments, n) : [], d = s ? function() {
            a(l, this, h);
        } : l;
        return e ? t(d, r) : t(d);
    } : t;
};
