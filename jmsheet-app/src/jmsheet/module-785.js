"use strict";
var i = require("./module-27.js"), r = require("./module-53.js"), a = require("./module-85.js"), o = require("./module-108.js"), s = require("./module-147.js"), l = require("./module-786.js"), c = require("./module-91.js"), u = require("./module-48.js"), A = l.Map, h = l.has, d = l.get, f = l.set, p = r([].push), g = c || u(function() {
    return 1 !== A.groupBy("ab", function(t) {
        return t;
    }).get("a").length;
});
i({
    target: "Map",
    stat: !0,
    forced: c || g
}, {
    groupBy: function(t, e) {
        o(t);
        a(e);
        var n = new A, i = 0;
        return s(t, function(t) {
            var r = e(t, i++);
            h(n, r) ? p(d(n, r), t) : f(n, r, [
                t
            ]);
        }), n;
    }
});
