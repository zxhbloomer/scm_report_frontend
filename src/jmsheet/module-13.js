var i = require("./module-472.js"), r = require("./module-254.js"), a = require("./module-470.js");
module.exports = function(t, e) {
    if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function");
    t.prototype = i(e && e.prototype, {
        constructor: {
            value: t,
            writable: !0,
            configurable: !0
        }
    });
    r(t, "prototype", {
        writable: !1
    });
    e && a(t, e);
};
module.exports.__esModule = !0;
module.exports.default = module.exports;
