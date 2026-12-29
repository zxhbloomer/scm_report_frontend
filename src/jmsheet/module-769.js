"use strict";
var i = require("./module-27.js"), r = require("./module-48.js"), a = require("./module-770.js");
i({
    target: "Set",
    proto: !0,
    real: !0,
    forced: !require("./module-170.js")("intersection") || r(function() {
        return "3,2" !== String(Array.from(new Set([
            1,
            2,
            3
        ]).intersection(new Set([
            3,
            2
        ]))));
    })
}, {
    intersection: a
});
