"use strict";
var i = require("./module-73.js"), r = require("./module-67.js"), a = require("./module-86.js"), o = require("./module-264.js"), s = require("./module-412.js"), l = o("IE_PROTO"), c = Object, u = c.prototype;
module.exports = s ? c.getPrototypeOf : function(t) {
    var e = a(t);
    if (i(e, l)) return e[l];
    var n = e.constructor;
    return r(n) && e instanceof n ? n.prototype : e instanceof c ? u : null;
};
