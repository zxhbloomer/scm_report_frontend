"use strict";
var i = require("./module-27.js"), r = require("./module-53.js"), a = Date, o = r(a.prototype.getTime);
i({
    target: "Date",
    stat: !0
}, {
    now: function() {
        return o(new a);
    }
});
