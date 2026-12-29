"use strict";
var i = Function.prototype.toString;
exports.a = function(t) {
    if (null != t) {
        try {
            return i.call(t);
        } catch (t) {}
        try {
            return t + "";
        } catch (t) {}
    }
    return "";
};
