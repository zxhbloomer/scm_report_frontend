"use strict";
var i = require("./module-27.js"), r = require("./module-332.js").includes, a = require("./module-48.js"), o = require("./module-190.js");
i({
    target: "Array",
    proto: !0,
    forced: a(function() {
        return !Array(1).includes();
    })
}, {
    includes: function(t) {
        return r(this, t, arguments.length > 1 ? arguments[1] : void 0);
    }
});
o("includes");
