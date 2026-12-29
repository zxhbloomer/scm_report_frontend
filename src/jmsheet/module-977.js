"use strict";
var i = require("./module-27.js"), r = require("./module-48.js"), a = require("./module-86.js"), o = require("./module-192.js"), s = require("./module-412.js");
i({
    target: "Object",
    stat: !0,
    forced: r(function() {
        o(1);
    }),
    sham: !s
}, {
    getPrototypeOf: function(t) {
        return o(a(t));
    }
});
