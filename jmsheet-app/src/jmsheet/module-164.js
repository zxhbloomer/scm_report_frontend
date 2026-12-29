"use strict";
var i, r, a, o = require("./module-637.js"), s = require("./module-60.js"), l = require("./module-69.js"), c = require("./module-123.js"), u = require("./module-73.js"), A = require("./module-257.js"), h = require("./module-264.js"), d = require("./module-223.js"), f = "Object already initialized", p = s.TypeError, g = s.WeakMap;
if (o || A.state) {
    var v = A.state || (A.state = new g);
    v.get = v.get;
    v.has = v.has;
    v.set = v.set;
    i = function(t, e) {
        if (v.has(t)) throw new p(f);
        return e.facade = t, v.set(t, e), e;
    };
    r = function(t) {
        return v.get(t) || {};
    };
    a = function(t) {
        return v.has(t);
    };
} else {
    var m = h("state");
    d[m] = !0;
    i = function(t, e) {
        if (u(t, m)) throw new p(f);
        return e.facade = t, c(t, m, e), e;
    };
    r = function(t) {
        return u(t, m) ? t[m] : {};
    };
    a = function(t) {
        return u(t, m);
    };
}
module.exports = {
    set: i,
    get: r,
    has: a,
    enforce: function(t) {
        return a(t) ? r(t) : i(t, {});
    },
    getterFor: function(t) {
        return function(e) {
            var n;
            if (!l(e) || (n = r(e)).type !== t) throw new p("Incompatible receiver, " + t + " required");
            return n;
        };
    }
};
