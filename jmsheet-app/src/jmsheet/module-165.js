"use strict";
var i = require("./module-48.js");
module.exports = function(t, e) {
    var n = [][t];
    return !!n && i(function() {
        n.call(null, e || function() {
            return 1;
        }, 1);
    });
};
