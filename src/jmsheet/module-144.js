"use strict";
var i = require("./module-330.js"), r = require("./module-67.js"), a = require("./module-113.js"), o = require("./module-64.js")("toStringTag"), s = Object, l = "Arguments" === a(function() {
    return arguments;
}());
module.exports = i ? a : function(t) {
    var e, n, i;
    return void 0 === t ? "Undefined" : null === t ? "Null" : "string" == typeof (n = function(t, e) {
        try {
            return t[e];
        } catch (t) {}
    }(e = s(t), o)) ? n : l ? a(e) : "Object" === (i = a(e)) && r(e.callee) ? "Arguments" : i;
};
