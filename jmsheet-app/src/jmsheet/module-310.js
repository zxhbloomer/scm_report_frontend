"use strict";
var t = module, e = exports;
function n(id) { switch (id) {
case 76: return require("./module-76.js");
case 280: return require("./module-280.js");
} throw new Error("unmapped webpack module "+id); }

(function(t) {
    var i = n(76), r = "object" == typeof exports && exports && !exports.nodeType && exports, a = r && "object" == typeof t && t && !t.nodeType && t, o = a && a.exports === r ? i.a.Buffer : void 0, s = o ? o.allocUnsafe : void 0;
    e.a = function(t, e) {
        if (e) return t.slice();
        var n = t.length, i = s ? s(n) : new t.constructor(n);
        return t.copy(i), i;
    };
}).call(this, n(280)(t));
