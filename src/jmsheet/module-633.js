"use strict";
var i = Math.ceil, r = Math.floor;
module.exports = Math.trunc || function(t) {
    var e = +t;
    return (e > 0 ? r : i)(e);
};
