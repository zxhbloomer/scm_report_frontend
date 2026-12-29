"use strict";
var i = require("./module-76.js").a.Uint8Array;
exports.a = function(t) {
    var e = new t.constructor(t.byteLength);
    return new i(e).set(new i(t)), e;
};
