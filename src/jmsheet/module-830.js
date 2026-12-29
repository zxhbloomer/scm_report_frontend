"use strict";
var i = require("./module-27.js"), r = require("./module-53.js"), a = require("./module-85.js"), o = require("./module-86.js"), s = require("./module-92.js"), l = require("./module-435.js"), c = require("./module-87.js"), u = require("./module-48.js"), A = require("./module-454.js"), h = require("./module-165.js"), d = require("./module-831.js"), f = require("./module-832.js"), p = require("./module-188.js"), g = require("./module-833.js"), v = [], m = r(v.sort), y = r(v.push), w = u(function() {
    v.sort(void 0);
}), b = u(function() {
    v.sort(null);
}), x = h("sort"), B = !u(function() {
    if (p) return p < 70;
    if (!(d && d > 3)) {
        if (f) return !0;
        if (g) return g < 603;
        var t, e, n, i, r = "";
        for(t = 65; t < 76; t++){
            switch(e = String.fromCharCode(t), t){
                case 66:
                case 69:
                case 70:
                case 72:
                    n = 3;
                    break;
                case 68:
                case 71:
                    n = 4;
                    break;
                default:
                    n = 2;
            }
            for(i = 0; i < 47; i++)v.push({
                k: e + i,
                v: n
            });
        }
        for(v.sort(function(t, e) {
            return e.v - t.v;
        }), i = 0; i < v.length; i++)e = v[i].k.charAt(0), r.charAt(r.length - 1) !== e && (r += e);
        return "DGBEFHACIJK" !== r;
    }
});
i({
    target: "Array",
    proto: !0,
    forced: w || !b || !x || !B
}, {
    sort: function(t) {
        void 0 !== t && a(t);
        var e = o(this);
        if (B) return void 0 === t ? m(e) : m(e, t);
        var n, i, r = [], u = s(e);
        for(i = 0; i < u; i++)i in e && y(r, e[i]);
        for(A(r, function(t) {
            return function(e, n) {
                return void 0 === n ? -1 : void 0 === e ? 1 : void 0 !== t ? +t(e, n) || 0 : c(e) > c(n) ? 1 : -1;
            };
        }(t)), n = s(r), i = 0; i < n;)e[i] = r[i++];
        for(; i < u;)l(e, i++);
        return e;
    }
});
