"use strict";
var i = TypeError;
module.exports = function(t) {
    if (t > 9007199254740991) throw i("Maximum allowed index exceeded");
    return t;
};
