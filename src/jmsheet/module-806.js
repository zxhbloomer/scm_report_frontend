"use strict";
var i = require("./module-27.js"), r = require("./module-91.js"), a = require("./module-195.js"), o = require("./module-48.js"), s = require("./module-78.js"), l = require("./module-67.js"), c = require("./module-444.js"), u = require("./module-450.js"), A = require("./module-124.js"), h = a && a.prototype;
if (i({
    target: "Promise",
    proto: !0,
    real: !0,
    forced: !!a && o(function() {
        h.finally.call({
            then: function() {}
        }, function() {});
    })
}, {
    finally: function(t) {
        var e = c(this, s("Promise")), n = l(t);
        return this.then(n ? function(n) {
            return u(e, t()).then(function() {
                return n;
            });
        } : t, n ? function(n) {
            return u(e, t()).then(function() {
                throw n;
            });
        } : t);
    }
}), !r && l(a)) {
    var d = s("Promise").prototype.finally;
    h.finally !== d && A(h, "finally", d, {
        unsafe: !0
    });
}
