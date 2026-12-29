"use strict";
var i = require("./module-68.js"), r = require("./module-48.js"), a = require("./module-53.js"), o = require("./module-192.js"), s = require("./module-221.js"), l = require("./module-102.js"), c = a(require("./module-255.js").f), u = a([].push), A = i && r(function() {
    var t = Object.create(null);
    return t[2] = 2, !c(t, 2);
}), h = function(t) {
    return function(e) {
        for(var n, r = l(e), a = s(r), h = A && null === o(r), d = a.length, f = 0, p = []; d > f;)n = a[f++], i && !(h ? n in r : c(r, n)) || u(p, t ? [
            n,
            r[n]
        ] : r[n]);
        return p;
    };
};
module.exports = {
    entries: h(!0),
    values: h(!1)
};
