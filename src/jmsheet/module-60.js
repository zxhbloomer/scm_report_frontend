"use strict";
(function(e) {
    var n = function(t) {
        return t && t.Math === Math && t;
    };
    module.exports = n("object" == typeof globalThis && globalThis) || n("object" == typeof window && window) || n("object" == typeof self && self) || n("object" == typeof e && e) || n("object" == typeof this && this) || function() {
        return this;
    }() || Function("return this")();
}).call(this, require("./module-161.js"));
