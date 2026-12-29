"use strict";
var i = require("./module-312.js"), r = require("./module-211.js");
exports.a = function(t, e, n, a) {
    var o = !n;
    n || (n = {});
    for(var s = -1, l = e.length; ++s < l;){
        var c = e[s], u = a ? a(n[c], t[c], c, n, t) : void 0;
        void 0 === u && (u = t[c]);
        o ? Object(r.a)(n, c, u) : Object(i.a)(n, c, u);
    }
    return n;
};
