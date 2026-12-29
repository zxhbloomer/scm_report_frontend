"use strict";
var i = require("./module-27.js"), r = require("./module-53.js"), a = require("./module-222.js"), o = RangeError, s = String.fromCharCode, l = String.fromCodePoint, c = r([].join);
i({
    target: "String",
    stat: !0,
    arity: 1,
    forced: !!l && 1 !== l.length
}, {
    fromCodePoint: function(t) {
        for(var e, n = [], i = arguments.length, r = 0; i > r;){
            if (e = +arguments[r++], a(e, 1114111) !== e) throw new o(e + " is not a valid code point");
            n[r] = e < 65536 ? s(e) : s(55296 + ((e -= 65536) >> 10), e % 1024 + 56320);
        }
        return c(n, "");
    }
});
