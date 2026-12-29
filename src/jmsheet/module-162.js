"use strict";
var i = String;
module.exports = function(t) {
    try {
        return i(t);
    } catch (t) {
        return "Object";
    }
};
