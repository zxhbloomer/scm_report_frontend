"use strict";
var i = require("./module-27.js"), r = require("./module-53.js"), a = require("./module-347.js"), o = require("./module-108.js"), s = require("./module-87.js"), l = require("./module-348.js"), c = r("".indexOf);
i({
    target: "String",
    proto: !0,
    forced: !l("includes")
}, {
    includes: function(t) {
        return !!~c(s(o(this)), s(a(t)), arguments.length > 1 ? arguments[1] : void 0);
    }
});
