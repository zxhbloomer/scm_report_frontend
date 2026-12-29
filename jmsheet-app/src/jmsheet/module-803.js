"use strict";
var i = require("./module-27.js"), r = require("./module-71.js"), a = require("./module-85.js"), o = require("./module-129.js"), s = require("./module-194.js"), l = require("./module-147.js");
i({
    target: "Promise",
    stat: !0,
    forced: require("./module-275.js")
}, {
    race: function(t) {
        var e = this, n = o.f(e), i = n.reject, c = s(function() {
            var o = a(e.resolve);
            l(t, function(t) {
                r(o, e, t).then(n.resolve, i);
            });
        });
        return c.error && i(c.value), n.promise;
    }
});
