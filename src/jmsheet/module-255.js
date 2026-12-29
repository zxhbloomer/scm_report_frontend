"use strict";
var i = {}.propertyIsEnumerable, r = Object.getOwnPropertyDescriptor, a = r && !i.call({
    1: 2
}, 1);
exports.f = a ? function(t) {
    var e = r(this, t);
    return !!e && e.enumerable;
} : i;
