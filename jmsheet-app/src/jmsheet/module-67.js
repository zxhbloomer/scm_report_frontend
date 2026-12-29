"use strict";
var i = "object" == typeof document && document.all;
module.exports = void 0 === i && void 0 !== i ? function(t) {
    return "function" == typeof t || t === i;
} : function(t) {
    return "function" == typeof t;
};
