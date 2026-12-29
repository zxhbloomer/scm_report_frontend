"use strict";
var i = require("./module-162.js"), r = TypeError;
module.exports = function(t, e) {
    if (!delete t[e]) throw new r("Cannot delete property " + i(e) + " of " + i(t));
};
