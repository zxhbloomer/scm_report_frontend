"use strict";
var i = require("./module-48.js"), r = require("./module-64.js"), a = require("./module-188.js"), o = r("species");
module.exports = function(t) {
    return a >= 51 || !i(function() {
        var e = [];
        return (e.constructor = {})[o] = function() {
            return {
                foo: 1
            };
        }, 1 !== e[t](Boolean).foo;
    });
};
