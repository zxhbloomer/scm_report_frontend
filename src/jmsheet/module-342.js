"use strict";
var i = require("./module-27.js"), r = require("./module-53.js"), a = require("./module-223.js"), o = require("./module-69.js"), s = require("./module-73.js"), l = require("./module-98.js").f, c = require("./module-265.js"), u = require("./module-403.js"), A = require("./module-764.js"), h = require("./module-258.js"), d = require("./module-437.js"), f = !1, p = h("meta"), g = 0, v = function(t) {
    l(t, p, {
        value: {
            objectID: "O" + g++,
            weakData: {}
        }
    });
}, m = module.exports = {
    enable: function() {
        m.enable = function() {};
        f = !0;
        var t = c.f, e = r([].splice), n = {};
        n[p] = 1;
        t(n).length && (c.f = function(n) {
            for(var i = t(n), r = 0, a = i.length; r < a; r++)if (i[r] === p) {
                e(i, r, 1);
                break;
            }
            return i;
        }, i({
            target: "Object",
            stat: !0,
            forced: !0
        }, {
            getOwnPropertyNames: u.f
        }));
    },
    fastKey: function(t, e) {
        if (!o(t)) return "symbol" == typeof t ? t : ("string" == typeof t ? "S" : "P") + t;
        if (!s(t, p)) {
            if (!A(t)) return "F";
            if (!e) return "E";
            v(t);
        }
        return t[p].objectID;
    },
    getWeakData: function(t, e) {
        if (!s(t, p)) {
            if (!A(t)) return !0;
            if (!e) return !1;
            v(t);
        }
        return t[p].weakData;
    },
    onFreeze: function(t) {
        return d && f && A(t) && !s(t, p) && v(t), t;
    }
};
a[p] = !0;
