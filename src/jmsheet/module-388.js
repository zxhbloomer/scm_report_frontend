var i = require("./module-471.js");
function r(t, e, n, r, a, o, s) {
    try {
        var l = t[o](s), c = l.value;
    } catch (t) {
        return void n(t);
    }
    l.done ? e(c) : i.resolve(c).then(r, a);
}
module.exports = function(t) {
    return function() {
        var e = this, n = arguments;
        return new i(function(i, a) {
            var o = t.apply(e, n);
            function s(t) {
                r(o, i, a, s, l, "next", t);
            }
            function l(t) {
                r(o, i, a, s, l, "throw", t);
            }
            s(void 0);
        });
    };
};
module.exports.__esModule = !0;
module.exports.default = module.exports;
