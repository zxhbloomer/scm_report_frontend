"use strict";
var i = require("./module-27.js"), r = require("./module-129.js");
i({
    target: "Promise",
    stat: !0,
    forced: require("./module-227.js").CONSTRUCTOR
}, {
    reject: function(t) {
        var e = r.f(this);
        return (0, e.reject)(t), e.promise;
    }
});
