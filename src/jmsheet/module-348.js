"use strict";
var i = require("./module-64.js")("match");
module.exports = function(t) {
    var e = /./;
    try {
        "/./"[t](e);
    } catch (n) {
        try {
            return e[i] = !1, "/./"[t](e);
        } catch (t) {}
    }
    return !1;
};
