"use strict";
var i = require("./module-27.js"), r = require("./module-57.js"), a = require("./module-192.js"), o = require("./module-269.js"), s = require("./module-789.js"), l = require("./module-145.js"), c = require("./module-123.js"), u = require("./module-141.js"), A = require("./module-790.js"), h = require("./module-791.js"), d = require("./module-147.js"), f = require("./module-794.js"), p = require("./module-64.js")("toStringTag"), g = Error, v = [].push, m = function(t, e) {
    var n, i = r(y, this);
    o ? n = o(new g, i ? a(this) : y) : (n = i ? this : l(y), c(n, p, "Error"));
    void 0 !== e && c(n, "message", f(e));
    h(n, m, n.stack, 1);
    arguments.length > 2 && A(n, arguments[2]);
    var s = [];
    return d(t, v, {
        that: s
    }), c(n, "errors", s), n;
};
o ? o(m, g) : s(m, g, {
    name: !0
});
var y = m.prototype = l(g.prototype, {
    constructor: u(1, m),
    message: u(1, ""),
    name: u(1, "AggregateError")
});
i({
    global: !0,
    constructor: !0,
    arity: 2
}, {
    AggregateError: m
});
