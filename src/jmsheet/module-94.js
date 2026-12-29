var i = require("./module-994.js"), r = require("./module-279.js"), a = require("./module-1001.js"), o = require("./module-1004.js");
function s() {
    var e;
    return module.exports = s = "undefined" != typeof Reflect && i ? r(e = i).call(e) : function(t, e, n) {
        var i = o(t, e);
        if (i) {
            var r = a(i, e);
            return r.get ? r.get.call(arguments.length < 3 ? t : n) : r.value;
        }
    }, module.exports.__esModule = !0, module.exports.default = module.exports, s.apply(null, arguments);
}
module.exports = s;
module.exports.__esModule = !0;
module.exports.default = module.exports;
