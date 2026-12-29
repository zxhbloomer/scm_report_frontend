"use strict";
var i = require("./module-27.js"), r = require("./module-48.js"), a = require("./module-142.js"), o = require("./module-69.js"), s = require("./module-86.js"), l = require("./module-92.js"), c = require("./module-261.js"), u = require("./module-219.js"), A = require("./module-262.js"), h = require("./module-220.js"), d = require("./module-64.js"), f = require("./module-188.js"), p = d("isConcatSpreadable"), g = f >= 51 || !r(function() {
    var t = [];
    return t[p] = !1, t.concat()[0] !== t;
}), v = function(t) {
    if (!o(t)) return !1;
    var e = t[p];
    return void 0 !== e ? !!e : a(t);
};
i({
    target: "Array",
    proto: !0,
    arity: 1,
    forced: !g || !h("concat")
}, {
    concat: function(t) {
        var e, n, i, r, a, o = s(this), h = A(o, 0), d = 0;
        for(e = -1, i = arguments.length; e < i; e++)if (v(a = -1 === e ? o : arguments[e])) for(r = l(a), c(d + r), n = 0; n < r; n++, d++)n in a && u(h, d, a[n]);
        else c(d + 1), u(h, d++, a);
        return h.length = d, h;
    }
});
