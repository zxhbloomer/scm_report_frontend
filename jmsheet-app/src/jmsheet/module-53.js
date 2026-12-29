"use strict";
var i = require("./module-216.js"), r = Function.prototype, a = r.call, o = i && r.bind.bind(a, a);
module.exports = i ? o : function(t) {
    return function() {
        return a.apply(t, arguments);
    };
};
