var i = require("./module-423.js"), r = require("./module-419.js"), a = require("./module-425.js");
module.exports = function(t, e) {
    if (t) {
        var n;
        if ("string" == typeof t) return a(t, e);
        var o = i(n = ({}).toString.call(t)).call(n, 8, -1);
        return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? r(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? a(t, e) : void 0;
    }
};
module.exports.__esModule = !0;
module.exports.default = module.exports;
