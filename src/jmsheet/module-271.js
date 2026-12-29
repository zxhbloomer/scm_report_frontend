"use strict";
var i = require("./module-71.js"), r = require("./module-89.js"), a = require("./module-328.js");
module.exports = function(t, e, n) {
    var o, s;
    r(t);
    try {
        if (!(o = a(t, "return"))) {
            if ("throw" === e) throw n;
            return n;
        }
        o = i(o, t);
    } catch (t) {
        s = !0;
        o = t;
    }
    if ("throw" === e) throw n;
    if (s) throw o;
    return r(o), n;
};
