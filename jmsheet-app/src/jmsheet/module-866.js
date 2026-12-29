"use strict";
var i = require("./module-27.js"), r = require("./module-126.js").some;
i({
    target: "Array",
    proto: !0,
    forced: !require("./module-165.js")("some")
}, {
    some: function(t) {
        return r(this, t, arguments.length > 1 ? arguments[1] : void 0);
    }
});
