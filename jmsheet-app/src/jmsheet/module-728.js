"use strict";
var i = require("./module-27.js"), r = require("./module-48.js"), a = require("./module-102.js"), o = require("./module-140.js").f, s = require("./module-68.js");
i({
    target: "Object",
    stat: !0,
    forced: !s || r(function() {
        o(1);
    }),
    sham: !s
}, {
    getOwnPropertyDescriptor: function(t, e) {
        return o(a(t), e);
    }
});
