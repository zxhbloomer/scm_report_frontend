"use strict";
var i = require("./module-60.js"), r = Object.defineProperty;
module.exports = function(t, e) {
    try {
        r(i, t, {
            value: e,
            configurable: !0,
            writable: !0
        });
    } catch (n) {
        i[t] = e;
    }
    return e;
};
