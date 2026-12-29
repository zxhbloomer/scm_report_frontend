"use strict";
var i = require("./module-27.js"), r = require("./module-60.js"), a = require("./module-457.js")(r.setTimeout, !0);
i({
    global: !0,
    bind: !0,
    forced: r.setTimeout !== a
}, {
    setTimeout: a
});
