"use strict";
module.exports = function(t, e) {
    return 1 === e ? function(e, n) {
        return e[t](n);
    } : function(e, n, i) {
        return e[t](n, i);
    };
};
