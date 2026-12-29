"use strict";
var i = require("./module-27.js"), r = require("./module-60.js"), a = require("./module-139.js"), o = require("./module-146.js"), s = require("./module-129.js"), l = require("./module-85.js"), c = require("./module-194.js"), u = r.Promise, A = !1;
i({
    target: "Promise",
    stat: !0,
    forced: !u || !u.try || c(function() {
        u.try(function(t) {
            A = 8 === t;
        }, 8);
    }).error || !A
}, {
    try: function(t) {
        var e = arguments.length > 1 ? o(arguments, 1) : [], n = s.f(this), i = c(function() {
            return a(l(t), void 0, e);
        });
        return (i.error ? n.reject : n.resolve)(i.value), n.promise;
    }
});
