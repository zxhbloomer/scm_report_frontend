"use strict";
var i = require("./module-213.js");
exports.a = function(t, e) {
    var n = e ? Object(i.a)(t.buffer) : t.buffer;
    return new t.constructor(n, t.byteOffset, t.length);
};
