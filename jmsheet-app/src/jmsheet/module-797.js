"use strict";
var i, r, a, o, s, l = require("./module-60.js"), c = require("./module-448.js"), u = require("./module-122.js"), A = require("./module-446.js").set, h = require("./module-449.js"), d = require("./module-447.js"), f = require("./module-798.js"), p = require("./module-799.js"), g = require("./module-274.js"), v = l.MutationObserver || l.WebKitMutationObserver, m = l.document, y = l.process, w = l.Promise, b = c("queueMicrotask");
if (!b) {
    var x = new h, B = function() {
        var t, e;
        for(g && (t = y.domain) && t.exit(); e = x.get();)try {
            e();
        } catch (t) {
            throw x.head && i(), t;
        }
        t && t.enter();
    };
    d || g || p || !v || !m ? !f && w && w.resolve ? ((o = w.resolve(void 0)).constructor = w, s = u(o.then, o), i = function() {
        s(B);
    }) : g ? i = function() {
        y.nextTick(B);
    } : (A = u(A, l), i = function() {
        A(B);
    }) : (r = !0, a = m.createTextNode(""), new v(B).observe(a, {
        characterData: !0
    }), i = function() {
        a.data = r = !r;
    });
    b = function(t) {
        x.head || i();
        x.add(t);
    };
}
module.exports = b;
