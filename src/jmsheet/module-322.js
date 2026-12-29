"use strict";
var i = require("./module-111.js"), r = require("./module-313.js"), a = require("./module-93.js"), o = {};
o["[object Float32Array]"] = o["[object Float64Array]"] = o["[object Int8Array]"] = o["[object Int16Array]"] = o["[object Int32Array]"] = o["[object Uint8Array]"] = o["[object Uint8ClampedArray]"] = o["[object Uint16Array]"] = o["[object Uint32Array]"] = !0;
o["[object Arguments]"] = o["[object Array]"] = o["[object ArrayBuffer]"] = o["[object Boolean]"] = o["[object DataView]"] = o["[object Date]"] = o["[object Error]"] = o["[object Function]"] = o["[object Map]"] = o["[object Number]"] = o["[object Object]"] = o["[object RegExp]"] = o["[object Set]"] = o["[object String]"] = o["[object WeakMap]"] = !1;
var s = function(t) {
    return Object(a.a)(t) && Object(r.a)(t.length) && !!o[Object(i.a)(t)];
}, l = require("./module-212.js"), c = require("./module-136.js"), u = c.a && c.a.isTypedArray, A = u ? Object(l.a)(u) : s;
exports.a = A;
