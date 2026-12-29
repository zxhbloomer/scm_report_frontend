"use strict";
var i = require("./module-27.js"), r = require("./module-126.js").find, a = require("./module-190.js"), o = "find", s = !0;
o in [] && Array(1)[o](function() {
    s = !1;
});
i({
    target: "Array",
    proto: !0,
    forced: s
}, {
    find: function(t) {
        return r(this, t, arguments.length > 1 ? arguments[1] : void 0);
    }
});
a(o);
