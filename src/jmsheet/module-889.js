"use strict";
var i = require("./module-27.js"), r = require("./module-53.js"), a = require("./module-142.js"), o = r([].reverse), s = [
    1,
    2
];
i({
    target: "Array",
    proto: !0,
    forced: String(s) === String(s.reverse())
}, {
    reverse: function() {
        return a(this) && (this.length = this.length), o(this);
    }
});
