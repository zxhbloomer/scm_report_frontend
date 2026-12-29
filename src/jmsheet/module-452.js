"use strict";
var i = require("./module-27.js"), r = require("./module-71.js"), a = require("./module-85.js"), o = require("./module-78.js"), s = require("./module-129.js"), l = require("./module-194.js"), c = require("./module-147.js"), u = require("./module-275.js"), A = "No one promise resolved";
i({
    target: "Promise",
    stat: !0,
    forced: u
}, {
    any: function(t) {
        var e = this, n = o("AggregateError"), i = s.f(e), u = i.resolve, h = i.reject, d = l(function() {
            var i = a(e.resolve), o = [], s = 0, l = 1, d = !1;
            c(t, function(t) {
                var a = s++, c = !1;
                l++;
                r(i, e, t).then(function(t) {
                    c || d || (d = !0, u(t));
                }, function(t) {
                    c || d || (c = !0, o[a] = t, --l || h(new n(o, A)));
                });
            });
            --l || h(new n(o, A));
        });
        return d.error && h(d.value), i.promise;
    }
});
