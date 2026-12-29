"use strict";
var i = require("./module-27.js"), r = require("./module-341.js").trim;
i({
    target: "String",
    proto: !0,
    forced: require("./module-815.js")("trim")
}, {
    trim: function() {
        return r(this);
    }
});
