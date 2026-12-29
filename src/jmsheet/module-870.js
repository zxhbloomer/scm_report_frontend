"use strict";
var i = require("./module-27.js"), r = require("./module-871.js"), a = require("./module-86.js"), o = require("./module-92.js"), s = require("./module-143.js"), l = require("./module-262.js");
i({
    target: "Array",
    proto: !0
}, {
    flat: function() {
        var t = arguments.length ? arguments[0] : void 0, e = a(this), n = o(e), i = l(e, 0);
        return i.length = r(i, e, e, n, 0, void 0 === t ? 1 : s(t)), i;
    }
});
