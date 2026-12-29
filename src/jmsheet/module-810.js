"use strict";
var i = require("./module-27.js"), r = require("./module-217.js"), a = require("./module-332.js").indexOf, o = require("./module-165.js"), s = r([].indexOf), l = !!s && 1 / s([
    1
], 1, -0) < 0;
i({
    target: "Array",
    proto: !0,
    forced: l || !o("indexOf")
}, {
    indexOf: function(t) {
        var e = arguments.length > 1 ? arguments[1] : void 0;
        return l ? s(this, t, e) || 0 : a(this, t, e);
    }
});
