var i = require("./module-259.js"), r = require("./module-335.js"), a = require("./module-340.js");
module.exports = function(t, e) {
    var n = null == t ? null : void 0 !== i && r(t) || t["@@iterator"];
    if (null != n) {
        var o, s, l, c, u = [], A = !0, h = !1;
        try {
            if (l = (n = n.call(t)).next, 0 === e) {
                if (Object(n) !== n) return;
                A = !1;
            } else for(; !(A = (o = l.call(n)).done) && (a(u).call(u, o.value), u.length !== e); A = !0);
        } catch (t) {
            h = !0;
            s = t;
        } finally{
            try {
                if (!A && null != n.return && (c = n.return(), Object(c) !== c)) return;
            } finally{
                if (h) throw s;
            }
        }
        return u;
    }
};
module.exports.__esModule = !0;
module.exports.default = module.exports;
