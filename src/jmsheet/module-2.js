var i = require("./module-254.js"), r = require("./module-396.js");
function a(t, e) {
    for(var n = 0; n < e.length; n++){
        var a = e[n];
        a.enumerable = a.enumerable || !1;
        a.configurable = !0;
        "value" in a && (a.writable = !0);
        i(t, r(a.key), a);
    }
}
module.exports = function(t, e, n) {
    return e && a(t.prototype, e), n && a(t, n), i(t, "prototype", {
        writable: !1
    }), t;
};
module.exports.__esModule = !0;
module.exports.default = module.exports;
