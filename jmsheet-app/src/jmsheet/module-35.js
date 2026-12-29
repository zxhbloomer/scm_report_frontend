var i = require("./module-254.js"), r = require("./module-396.js");
module.exports = function(t, e, n) {
    return (e = r(e)) in t ? i(t, e, {
        value: n,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : t[e] = n, t;
};
module.exports.__esModule = !0;
module.exports.default = module.exports;
