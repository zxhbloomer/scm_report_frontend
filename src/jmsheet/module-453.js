"use strict";
var i = require("./module-27.js"), r = require("./module-129.js");
i({
    target: "Promise",
    stat: !0
}, {
    withResolvers: function() {
        var t = r.f(this);
        return {
            promise: t.promise,
            resolve: t.resolve,
            reject: t.reject
        };
    }
});
