"use strict";
var i = require("./module-27.js"), r = require("./module-126.js").findIndex, a = require("./module-190.js"), o = "findIndex", s = !0;
o in [] && Array(1)[o](function() {
    s = !1;
});
i({
    target: "Array",
    proto: !0,
    forced: s
}, {
    findIndex: function(t) {
        return r(this, t, arguments.length > 1 ? arguments[1] : void 0);
    }
});
a(o);
