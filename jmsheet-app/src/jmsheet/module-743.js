"use strict";
var i = require("./module-27.js"), r = require("./module-86.js"), a = require("./module-92.js"), o = require("./module-434.js"), s = require("./module-261.js");
i({
    target: "Array",
    proto: !0,
    arity: 1,
    forced: require("./module-48.js")(function() {
        return 4294967297 !== [].push.call({
            length: 4294967296
        }, 1);
    }) || !function() {
        try {
            Object.defineProperty([], "length", {
                writable: !1
            }).push();
        } catch (t) {
            return t instanceof TypeError;
        }
    }()
}, {
    push: function(t) {
        var e = r(this), n = a(e), i = arguments.length;
        s(n + i);
        for(var l = 0; l < i; l++)e[n] = arguments[l], n++;
        return o(e, n), n;
    }
});
