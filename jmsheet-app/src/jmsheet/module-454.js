"use strict";
var i = require("./module-146.js"), r = Math.floor, a = function(t, e) {
    var n = t.length;
    if (n < 8) for(var o, s, l = 1; l < n;){
        for(s = l, o = t[l]; s && e(t[s - 1], o) > 0;)t[s] = t[--s];
        s !== l++ && (t[s] = o);
    }
    else for(var c = r(n / 2), u = a(i(t, 0, c), e), A = a(i(t, c), e), h = u.length, d = A.length, f = 0, p = 0; f < h || p < d;)t[f + p] = f < h && p < d ? e(u[f], A[p]) <= 0 ? u[f++] : A[p++] : f < h ? u[f++] : A[p++];
    return t;
};
module.exports = a;
