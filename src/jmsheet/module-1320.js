"use strict";
var i = require("./module-27.js"), r = require("./module-437.js"), a = require("./module-48.js"), o = require("./module-69.js"), s = require("./module-342.js").onFreeze, l = Object.freeze;
i({
    target: "Object",
    stat: !0,
    forced: a(function() {
        l(1);
    }),
    sham: !r
}, {
    freeze: function(t) {
        return l && o(t) ? l(s(t)) : t;
    }
});
