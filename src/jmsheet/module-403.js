"use strict";
var i = require("./module-113.js"), r = require("./module-102.js"), a = require("./module-265.js").f, o = require("./module-146.js"), s = "object" == typeof window && window && Object.getOwnPropertyNames ? Object.getOwnPropertyNames(window) : [];
module.exports.f = function(t) {
    return s && "Window" === i(t) ? function(t) {
        try {
            return a(t);
        } catch (t) {
            return o(s);
        }
    }(t) : a(r(t));
};
