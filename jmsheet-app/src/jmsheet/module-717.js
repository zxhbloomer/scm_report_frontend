"use strict";
var i = require("./module-126.js").forEach, r = require("./module-165.js")("forEach");
module.exports = r ? [].forEach : function(t) {
    return i(this, t, arguments.length > 1 ? arguments[1] : void 0);
};
