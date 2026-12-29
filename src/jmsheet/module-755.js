"use strict";
var i = require("./module-27.js"), r = require("./module-86.js"), a = require("./module-222.js"), o = require("./module-143.js"), s = require("./module-92.js"), l = require("./module-434.js"), c = require("./module-261.js"), u = require("./module-262.js"), A = require("./module-219.js"), h = require("./module-435.js"), d = require("./module-220.js")("splice"), f = Math.max, p = Math.min;
i({
    target: "Array",
    proto: !0,
    forced: !d
}, {
    splice: function(t, e) {
        var n, i, d, g, v, m, y = r(this), w = s(y), b = a(t, w), x = arguments.length;
        for(0 === x ? n = i = 0 : 1 === x ? (n = 0, i = w - b) : (n = x - 2, i = p(f(o(e), 0), w - b)), c(w + n - i), d = u(y, i), g = 0; g < i; g++)(v = b + g) in y && A(d, g, y[v]);
        if (d.length = i, n < i) {
            for(g = b; g < w - i; g++)m = g + n, (v = g + i) in y ? y[m] = y[v] : h(y, m);
            for(g = w; g > w - i + n; g--)h(y, g - 1);
        } else if (n > i) for(g = w - i; g > b; g--)m = g + n - 1, (v = g + i - 1) in y ? y[m] = y[v] : h(y, m);
        for(g = 0; g < n; g++)y[g + b] = arguments[g + 2];
        return l(y, w - i + n), d;
    }
});
