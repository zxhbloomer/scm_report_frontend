"use strict";
var i = TypeError;
module.exports = function(t, e) {
    if (t < e) throw new i("Not enough arguments");
    return t;
};
