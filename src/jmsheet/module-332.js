"use strict";
var i = require("./module-102.js"), r = require("./module-222.js"), a = require("./module-92.js"), o = function(t) {
    return function(e, n, o) {
        var s = i(e), l = a(s);
        if (0 === l) return !t && -1;
        var c, u = r(o, l);
        if (t && n != n) {
            for(; l > u;)if ((c = s[u++]) != c) return !0;
        } else for(; l > u; u++)if ((t || u in s) && s[u] === n) return t || u || 0;
        return !t && -1;
    };
};
module.exports = {
    includes: o(!0),
    indexOf: o(!1)
};
