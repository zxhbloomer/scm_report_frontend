"use strict";
var i = require("./module-27.js"), r = require("./module-187.js"), a = require("./module-48.js"), o = require("./module-266.js"), s = require("./module-86.js");
i({
    target: "Object",
    stat: !0,
    forced: !r || a(function() {
        o.f(1);
    })
}, {
    getOwnPropertySymbols: function(t) {
        var e = o.f;
        return e ? e(s(t)) : [];
    }
});
