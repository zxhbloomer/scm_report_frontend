"use strict";
var i = require("./module-27.js"), r = require("./module-78.js"), a = require("./module-91.js"), o = require("./module-195.js"), s = require("./module-227.js").CONSTRUCTOR, l = require("./module-450.js"), c = r("Promise"), u = a && !s;
i({
    target: "Promise",
    stat: !0,
    forced: a || s
}, {
    resolve: function(t) {
        return l(u && this === c ? o : this, t);
    }
});
