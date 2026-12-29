"use strict";
var i = require("./module-53.js"), r = require("./module-85.js"), a = require("./module-69.js"), o = require("./module-73.js"), s = require("./module-146.js"), l = require("./module-216.js"), c = Function, u = i([].concat), A = i([].join), h = {};
module.exports = l ? c.bind : function(t) {
    var e = r(this), n = e.prototype, i = s(arguments, 1), l = function() {
        var n = u(i, s(arguments));
        return this instanceof l ? function(t, e, n) {
            if (!o(h, e)) {
                for(var i = [], r = 0; r < e; r++)i[r] = "a[" + r + "]";
                h[e] = c("C,a", "return new C(" + A(i, ",") + ")");
            }
            return h[e](t, n);
        }(e, n.length, n) : e.apply(t, n);
    };
    return a(n) && (l.prototype = n), l;
};
