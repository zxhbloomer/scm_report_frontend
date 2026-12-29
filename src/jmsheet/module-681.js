var i = require("./module-682.js"), r = require("./module-118.js").default;
module.exports = function(t, e) {
    if ("object" != r(t) || !t) return t;
    var n = t[i];
    if (void 0 !== n) {
        var a = n.call(t, e || "default");
        if ("object" != r(a)) return a;
        throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return ("string" === e ? String : Number)(t);
};
module.exports.__esModule = !0;
module.exports.default = module.exports;
