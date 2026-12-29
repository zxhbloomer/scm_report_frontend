"use strict";
var i = require("./module-27.js"), r = require("./module-894.js").left, a = require("./module-165.js"), o = require("./module-188.js");
i({
    target: "Array",
    proto: !0,
    forced: !require("./module-274.js") && o > 79 && o < 83 || !a("reduce")
}, {
    reduce: function(t) {
        var e = arguments.length;
        return r(this, t, e, e > 1 ? arguments[1] : void 0);
    }
});
