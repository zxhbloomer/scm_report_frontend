"use strict";
var i = require("./module-88.js"), r = Object.create, a = function() {
    function t() {}
    return function(e) {
        if (!Object(i.a)(e)) return {};
        if (r) return r(e);
        t.prototype = e;
        var n = new t;
        return t.prototype = void 0, n;
    };
}(), o = require("./module-210.js"), s = require("./module-209.js");
exports.a = function(t) {
    return "function" != typeof t.constructor || Object(s.a)(t) ? {} : a(Object(o.a)(t));
};
