"use strict";
var i = require("./module-27.js"), r = require("./module-71.js"), a = require("./module-85.js"), o = require("./module-129.js"), s = require("./module-194.js"), l = require("./module-147.js");
i({
    target: "Promise",
    stat: !0,
    forced: require("./module-275.js")
}, {
    all: function(t) {
        var e = this, n = o.f(e), i = n.resolve, c = n.reject, u = s(function() {
            var n = a(e.resolve), o = [], s = 0, u = 1;
            l(t, function(t) {
                var a = s++, l = !1;
                u++;
                r(n, e, t).then(function(t) {
                    l || (l = !0, o[a] = t, --u || i(o));
                }, c);
            });
            --u || i(o);
        });
        return u.error && c(u.value), n.promise;
    }
});
