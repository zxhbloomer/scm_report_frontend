"use strict";
var i = require("./module-27.js"), r = require("./module-78.js"), a = require("./module-139.js"), o = require("./module-469.js"), s = require("./module-445.js"), l = require("./module-89.js"), c = require("./module-69.js"), u = require("./module-145.js"), A = require("./module-48.js"), h = r("Reflect", "construct"), d = Object.prototype, f = [].push, p = A(function() {
    function t() {}
    return !(h(function() {}, [], t) instanceof t);
}), g = !A(function() {
    h(function() {});
}), v = p || g;
i({
    target: "Reflect",
    stat: !0,
    forced: v,
    sham: v
}, {
    construct: function(t, e) {
        s(t);
        l(e);
        var n = arguments.length < 3 ? t : s(arguments[2]);
        if (g && !p) return h(t, e, n);
        if (t === n) {
            switch(e.length){
                case 0:
                    return new t;
                case 1:
                    return new t(e[0]);
                case 2:
                    return new t(e[0], e[1]);
                case 3:
                    return new t(e[0], e[1], e[2]);
                case 4:
                    return new t(e[0], e[1], e[2], e[3]);
            }
            var i = [
                null
            ];
            return a(f, i, e), new (a(o, t, i));
        }
        var r = n.prototype, A = u(c(r) ? r : d), v = a(t, A, e);
        return c(v) ? v : A;
    }
});
