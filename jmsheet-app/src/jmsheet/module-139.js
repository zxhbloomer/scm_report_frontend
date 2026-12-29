"use strict";
var i = require("./module-216.js"), r = Function.prototype, a = r.apply, o = r.call;
module.exports = "object" == typeof Reflect && Reflect.apply || (i ? o.bind(a) : function() {
    return o.apply(a, arguments);
});
