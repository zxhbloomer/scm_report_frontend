"use strict";
var i = require("./module-27.js"), r = require("./module-71.js"), a = require("./module-86.js"), o = require("./module-391.js"), s = require("./module-840.js"), l = require("./module-113.js");
i({
    target: "Date",
    proto: !0,
    forced: require("./module-48.js")(function() {
        return null !== new Date(NaN).toJSON() || 1 !== r(Date.prototype.toJSON, {
            toISOString: function() {
                return 1;
            }
        });
    })
}, {
    toJSON: function(t) {
        var e = a(this), n = o(e, "number");
        return "number" != typeof n || isFinite(n) ? "toISOString" in e || "Date" !== l(e) ? e.toISOString() : r(s, e) : null;
    }
});
