"use strict";
var i, r, a, o = require("./module-27.js"), s = require("./module-91.js"), l = require("./module-274.js"), c = require("./module-60.js"), u = require("./module-71.js"), A = require("./module-124.js"), h = require("./module-269.js"), d = require("./module-125.js"), f = require("./module-440.js"), p = require("./module-85.js"), g = require("./module-67.js"), v = require("./module-69.js"), m = require("./module-273.js"), y = require("./module-444.js"), w = require("./module-446.js").set, b = require("./module-797.js"), x = require("./module-800.js"), B = require("./module-194.js"), C = require("./module-449.js"), _ = require("./module-164.js"), S = require("./module-195.js"), k = require("./module-227.js"), I = require("./module-129.js"), L = "Promise", M = k.CONSTRUCTOR, T = k.REJECTION_EVENT, D = k.SUBCLASSING, F = _.getterFor(L), E = _.set, O = S && S.prototype, P = S, N = O, U = c.TypeError, Q = c.document, R = c.process, H = I.f, j = H, z = !!(Q && Q.createEvent && c.dispatchEvent), V = "unhandledrejection", G = function(t) {
    var e;
    return !(!v(t) || !g(e = t.then)) && e;
}, W = function(t, e) {
    var n, i, r, a = e.value, o = 1 === e.state, s = o ? t.ok : t.fail, l = t.resolve, c = t.reject, A = t.domain;
    try {
        s ? (o || (2 === e.rejection && J(e), e.rejection = 1), !0 === s ? n = a : (A && A.enter(), n = s(a), A && (A.exit(), r = !0)), n === t.promise ? c(new U("Promise-chain cycle")) : (i = G(n)) ? u(i, n, l, c) : l(n)) : c(a);
    } catch (t) {
        A && !r && A.exit();
        c(t);
    }
}, K = function(t, e) {
    t.notified || (t.notified = !0, b(function() {
        for(var n, i = t.reactions; n = i.get();)W(n, t);
        t.notified = !1;
        e && !t.rejection && X(t);
    }));
}, q = function(t, e, n) {
    var i, r;
    z ? ((i = Q.createEvent("Event")).promise = e, i.reason = n, i.initEvent(t, !1, !0), c.dispatchEvent(i)) : i = {
        promise: e,
        reason: n
    };
    !T && (r = c["on" + t]) ? r(i) : t === V && x("Unhandled promise rejection", n);
}, X = function(t) {
    u(w, c, function() {
        var e, n = t.facade, i = t.value;
        if (Y(t) && (e = B(function() {
            l ? R.emit("unhandledRejection", i, n) : q(V, n, i);
        }), t.rejection = l || Y(t) ? 2 : 1, e.error)) throw e.value;
    });
}, Y = function(t) {
    return 1 !== t.rejection && !t.parent;
}, J = function(t) {
    u(w, c, function() {
        var e = t.facade;
        l ? R.emit("rejectionHandled", e) : q("rejectionhandled", e, t.value);
    });
}, Z = function(t, e, n) {
    return function(i) {
        t(e, i, n);
    };
}, $ = function(t, e, n) {
    t.done || (t.done = !0, n && (t = n), t.value = e, t.state = 2, K(t, !0));
}, tt = function(t, e, n) {
    if (!t.done) {
        t.done = !0;
        n && (t = n);
        try {
            if (t.facade === e) throw new U("Promise can't be resolved itself");
            var i = G(e);
            i ? b(function() {
                var n = {
                    done: !1
                };
                try {
                    u(i, e, Z(tt, n, t), Z($, n, t));
                } catch (e) {
                    $(n, e, t);
                }
            }) : (t.value = e, t.state = 1, K(t, !1));
        } catch (e) {
            $({
                done: !1
            }, e, t);
        }
    }
};
if (M && (N = (P = function(t) {
    m(this, N);
    p(t);
    u(i, this);
    var e = F(this);
    try {
        t(Z(tt, e), Z($, e));
    } catch (t) {
        $(e, t);
    }
}).prototype, (i = function(t) {
    E(this, {
        type: L,
        done: !1,
        notified: !1,
        parent: !1,
        reactions: new C,
        rejection: !1,
        state: 0,
        value: null
    });
}).prototype = A(N, "then", function(t, e) {
    var n = F(this), i = H(y(this, P));
    return n.parent = !0, i.ok = !g(t) || t, i.fail = g(e) && e, i.domain = l ? R.domain : void 0, 0 === n.state ? n.reactions.add(i) : b(function() {
        W(i, n);
    }), i.promise;
}), r = function() {
    var t = new i, e = F(t);
    this.promise = t;
    this.resolve = Z(tt, e);
    this.reject = Z($, e);
}, I.f = H = function(t) {
    return t === P || undefined === t ? new r(t) : j(t);
}, !s && g(S) && O !== Object.prototype)) {
    a = O.then;
    D || A(O, "then", function(t, e) {
        var n = this;
        return new P(function(t, e) {
            u(a, n, t, e);
        }).then(t, e);
    }, {
        unsafe: !0
    });
    try {
        delete O.constructor;
    } catch (t) {}
    h && h(O, N);
}
o({
    global: !0,
    constructor: !0,
    wrap: !0,
    forced: M
}, {
    Promise: P
});
d(P, L, !1, !0);
f(L);
