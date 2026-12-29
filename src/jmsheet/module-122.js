"use strict";
var i = require("./module-217.js"), r = require("./module-85.js"), a = require("./module-216.js"), o = i(i.bind);
module.exports = function(t, e) {
    return r(t), void 0 === e ? t : a ? o(t, e) : function() {
        return t.apply(e, arguments);
    };
};
