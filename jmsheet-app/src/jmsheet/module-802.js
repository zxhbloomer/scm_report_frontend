"use strict";
var i = require("./module-27.js"), r = require("./module-91.js"), a = require("./module-227.js").CONSTRUCTOR, o = require("./module-195.js"), s = require("./module-78.js"), l = require("./module-67.js"), c = require("./module-124.js"), u = o && o.prototype;
if (i({
    target: "Promise",
    proto: !0,
    forced: a,
    real: !0
}, {
    catch: function(t) {
        return this.then(void 0, t);
    }
}), !r && l(o)) {
    var A = s("Promise").prototype.catch;
    u.catch !== A && c(u, "catch", A, {
        unsafe: !0
    });
}
