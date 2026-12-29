"use strict";
var i = require("./module-53.js"), r = Error, a = i("".replace), o = String(new r("zxcasd").stack), s = /\n\s*at [^:]*:[^\n]*/, l = s.test(o);
module.exports = function(t, e) {
    if (l && "string" == typeof t && !r.prepareStackTrace) for(; e--;)t = a(t, s, "");
    return t;
};
