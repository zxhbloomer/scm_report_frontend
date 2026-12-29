"use strict";
var i = require("./module-78.js"), r = require("./module-53.js"), a = i("Symbol"), o = a.keyFor, s = r(a.prototype.valueOf);
module.exports = a.isRegisteredSymbol || function(t) {
    try {
        return void 0 !== o(s(t));
    } catch (t) {
        return !1;
    }
};
