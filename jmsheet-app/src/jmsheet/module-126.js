"use strict";
var i = require("./module-122.js"), r = require("./module-53.js"), a = require("./module-256.js"), o = require("./module-86.js"), s = require("./module-92.js"), l = require("./module-262.js"), c = r([].push), u = function(t) {
    var e = 1 === t, n = 2 === t, r = 3 === t, u = 4 === t, A = 6 === t, h = 7 === t, d = 5 === t || A;
    return function(f, p, g, v) {
        for(var m, y, w = o(f), b = a(w), x = s(b), B = i(p, g), C = 0, _ = v || l, S = e ? _(f, x) : n || h ? _(f, 0) : void 0; x > C; C++)if ((d || C in b) && (y = B(m = b[C], C, w), t)) if (e) S[C] = y;
        else if (y) switch(t){
            case 3:
                return !0;
            case 5:
                return m;
            case 6:
                return C;
            case 2:
                c(S, m);
        }
        else switch(t){
            case 4:
                return !1;
            case 7:
                c(S, m);
        }
        return A ? -1 : r || u ? u : S;
    };
};
module.exports = {
    forEach: u(0),
    map: u(1),
    filter: u(2),
    some: u(3),
    every: u(4),
    find: u(5),
    findIndex: u(6),
    filterReject: u(7)
};
