"use strict";
var i = require("./module-71.js");
module.exports = function(t, e, n) {
    for(var r, a, o = n ? t : t.iterator, s = t.next; !(r = i(s, o)).done;)if (void 0 !== (a = e(r.value))) return a;
};
