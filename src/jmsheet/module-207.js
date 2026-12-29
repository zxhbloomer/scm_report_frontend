"use strict";
var i = require("./module-111.js"), r = require("./module-88.js");
exports.a = function(t) {
    if (!Object(r.a)(t)) return !1;
    var e = Object(i.a)(t);
    return "[object Function]" == e || "[object GeneratorFunction]" == e || "[object AsyncFunction]" == e || "[object Proxy]" == e;
};
