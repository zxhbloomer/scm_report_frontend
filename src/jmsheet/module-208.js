"use strict";
var t = module, e = exports;
function n(id) { switch (id) {
case 76: return require("./module-76.js");
case 610: return require("./module-610.js");
case 280: return require("./module-280.js");
} throw new Error("unmapped webpack module "+id); }

(function(t) {
    var i = n(76), r = n(610), a = "object" == typeof exports && exports && !exports.nodeType && exports, o = a && "object" == typeof t && t && !t.nodeType && t, s = o && o.exports === a ? i.a.Buffer : void 0, l = (s ? s.isBuffer : void 0) || r.a;
    e.a = l;
}).call(this, n(280)(t));
