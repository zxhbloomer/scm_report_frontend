var i = require("./module-118.js").default, r = require("./module-254.js"), a = require("./module-259.js"), o = require("./module-472.js"), s = require("./module-473.js"), l = require("./module-978.js"), c = require("./module-340.js"), u = require("./module-349.js"), A = require("./module-471.js"), h = require("./module-981.js"), d = require("./module-423.js");
function f() {
    "use strict";
    module.exports = f = function() {
        return n;
    };
    module.exports.__esModule = !0;
    module.exports.default = module.exports;
    var e, n = {}, p = Object.prototype, g = p.hasOwnProperty, v = r || function(t, e, n) {
        t[e] = n.value;
    }, m = "function" == typeof a ? a : {}, y = m.iterator || "@@iterator", w = m.asyncIterator || "@@asyncIterator", b = m.toStringTag || "@@toStringTag";
    function x(t, e, n) {
        return r(t, e, {
            value: n,
            enumerable: !0,
            configurable: !0,
            writable: !0
        }), t[e];
    }
    try {
        x({}, "");
    } catch (e) {
        x = function(t, e, n) {
            return t[e] = n;
        };
    }
    function B(t, e, n, i) {
        var r = e && e.prototype instanceof M ? e : M, a = o(r.prototype), s = new j(i || []);
        return v(a, "_invoke", {
            value: U(t, n, s)
        }), a;
    }
    function C(t, e, n) {
        try {
            return {
                type: "normal",
                arg: t.call(e, n)
            };
        } catch (t) {
            return {
                type: "throw",
                arg: t
            };
        }
    }
    n.wrap = B;
    var _ = "suspendedStart", S = "suspendedYield", k = "executing", I = "completed", L = {};
    function M() {}
    function T() {}
    function D() {}
    var F = {};
    x(F, y, function() {
        return this;
    });
    var E = s && s(s(z([])));
    E && E !== p && g.call(E, y) && (F = E);
    var O = D.prototype = M.prototype = o(F);
    function P(t) {
        var e;
        l(e = [
            "next",
            "throw",
            "return"
        ]).call(e, function(e) {
            x(t, e, function(t) {
                return this._invoke(e, t);
            });
        });
    }
    function N(t, e) {
        function n(r, a, o, s) {
            var l = C(t[r], t, a);
            if ("throw" !== l.type) {
                var c = l.arg, u = c.value;
                return u && "object" == i(u) && g.call(u, "__await") ? e.resolve(u.__await).then(function(t) {
                    n("next", t, o, s);
                }, function(t) {
                    n("throw", t, o, s);
                }) : e.resolve(u).then(function(t) {
                    c.value = t;
                    o(c);
                }, function(t) {
                    return n("throw", t, o, s);
                });
            }
            s(l.arg);
        }
        var r;
        v(this, "_invoke", {
            value: function(t, i) {
                function a() {
                    return new e(function(e, r) {
                        n(t, i, e, r);
                    });
                }
                return r = r ? r.then(a, a) : a();
            }
        });
    }
    function U(t, n, i) {
        var r = _;
        return function(a, o) {
            if (r === k) throw Error("Generator is already running");
            if (r === I) {
                if ("throw" === a) throw o;
                return {
                    value: e,
                    done: !0
                };
            }
            for(i.method = a, i.arg = o;;){
                var s = i.delegate;
                if (s) {
                    var l = Q(s, i);
                    if (l) {
                        if (l === L) continue;
                        return l;
                    }
                }
                if ("next" === i.method) i.sent = i._sent = i.arg;
                else if ("throw" === i.method) {
                    if (r === _) throw r = I, i.arg;
                    i.dispatchException(i.arg);
                } else "return" === i.method && i.abrupt("return", i.arg);
                r = k;
                var c = C(t, n, i);
                if ("normal" === c.type) {
                    if (r = i.done ? I : S, c.arg === L) continue;
                    return {
                        value: c.arg,
                        done: i.done
                    };
                }
                "throw" === c.type && (r = I, i.method = "throw", i.arg = c.arg);
            }
        };
    }
    function Q(t, n) {
        var i = n.method, r = t.iterator[i];
        if (r === e) return n.delegate = null, "throw" === i && t.iterator.return && (n.method = "return", n.arg = e, Q(t, n), "throw" === n.method) || "return" !== i && (n.method = "throw", n.arg = new TypeError("The iterator does not provide a '" + i + "' method")), L;
        var a = C(r, t.iterator, n.arg);
        if ("throw" === a.type) return n.method = "throw", n.arg = a.arg, n.delegate = null, L;
        var o = a.arg;
        return o ? o.done ? (n[t.resultName] = o.value, n.next = t.nextLoc, "return" !== n.method && (n.method = "next", n.arg = e), n.delegate = null, L) : o : (n.method = "throw", n.arg = new TypeError("iterator result is not an object"), n.delegate = null, L);
    }
    function R(t) {
        var e, n = {
            tryLoc: t[0]
        };
        1 in t && (n.catchLoc = t[1]);
        2 in t && (n.finallyLoc = t[2], n.afterLoc = t[3]);
        c(e = this.tryEntries).call(e, n);
    }
    function H(t) {
        var e = t.completion || {};
        e.type = "normal";
        delete e.arg;
        t.completion = e;
    }
    function j(t) {
        this.tryEntries = [
            {
                tryLoc: "root"
            }
        ];
        l(t).call(t, R, this);
        this.reset(!0);
    }
    function z(t) {
        if (t || "" === t) {
            var n = t[y];
            if (n) return n.call(t);
            if ("function" == typeof t.next) return t;
            if (!isNaN(t.length)) {
                var r = -1, a = function n() {
                    for(; ++r < t.length;)if (g.call(t, r)) return n.value = t[r], n.done = !1, n;
                    return n.value = e, n.done = !0, n;
                };
                return a.next = a;
            }
        }
        throw new TypeError(i(t) + " is not iterable");
    }
    return T.prototype = D, v(O, "constructor", {
        value: D,
        configurable: !0
    }), v(D, "constructor", {
        value: T,
        configurable: !0
    }), T.displayName = x(D, b, "GeneratorFunction"), n.isGeneratorFunction = function(t) {
        var e = "function" == typeof t && t.constructor;
        return !!e && (e === T || "GeneratorFunction" === (e.displayName || e.name));
    }, n.mark = function(t) {
        return u ? u(t, D) : (t.__proto__ = D, x(t, b, "GeneratorFunction")), t.prototype = o(O), t;
    }, n.awrap = function(t) {
        return {
            __await: t
        };
    }, P(N.prototype), x(N.prototype, w, function() {
        return this;
    }), n.AsyncIterator = N, n.async = function(t, e, i, r, a) {
        void 0 === a && (a = A);
        var o = new N(B(t, e, i, r), a);
        return n.isGeneratorFunction(e) ? o : o.next().then(function(t) {
            return t.done ? t.value : o.next();
        });
    }, P(O), x(O, b, "Generator"), x(O, y, function() {
        return this;
    }), x(O, "toString", function() {
        return "[object Generator]";
    }), n.keys = function(t) {
        var e = Object(t), n = [];
        for(var i in e)c(n).call(n, i);
        return h(n).call(n), function t() {
            for(; n.length;){
                var i = n.pop();
                if (i in e) return t.value = i, t.done = !1, t;
            }
            return t.done = !0, t;
        };
    }, n.values = z, j.prototype = {
        constructor: j,
        reset: function(t) {
            var n;
            if (this.prev = 0, this.next = 0, this.sent = this._sent = e, this.done = !1, this.delegate = null, this.method = "next", this.arg = e, l(n = this.tryEntries).call(n, H), !t) for(var i in this)"t" === i.charAt(0) && g.call(this, i) && !isNaN(+d(i).call(i, 1)) && (this[i] = e);
        },
        stop: function() {
            this.done = !0;
            var t = this.tryEntries[0].completion;
            if ("throw" === t.type) throw t.arg;
            return this.rval;
        },
        dispatchException: function(t) {
            if (this.done) throw t;
            var n = this;
            function i(i, r) {
                return o.type = "throw", o.arg = t, n.next = i, r && (n.method = "next", n.arg = e), !!r;
            }
            for(var r = this.tryEntries.length - 1; r >= 0; --r){
                var a = this.tryEntries[r], o = a.completion;
                if ("root" === a.tryLoc) return i("end");
                if (a.tryLoc <= this.prev) {
                    var s = g.call(a, "catchLoc"), l = g.call(a, "finallyLoc");
                    if (s && l) {
                        if (this.prev < a.catchLoc) return i(a.catchLoc, !0);
                        if (this.prev < a.finallyLoc) return i(a.finallyLoc);
                    } else if (s) {
                        if (this.prev < a.catchLoc) return i(a.catchLoc, !0);
                    } else {
                        if (!l) throw Error("try statement without catch or finally");
                        if (this.prev < a.finallyLoc) return i(a.finallyLoc);
                    }
                }
            }
        },
        abrupt: function(t, e) {
            for(var n = this.tryEntries.length - 1; n >= 0; --n){
                var i = this.tryEntries[n];
                if (i.tryLoc <= this.prev && g.call(i, "finallyLoc") && this.prev < i.finallyLoc) {
                    var r = i;
                    break;
                }
            }
            r && ("break" === t || "continue" === t) && r.tryLoc <= e && e <= r.finallyLoc && (r = null);
            var a = r ? r.completion : {};
            return a.type = t, a.arg = e, r ? (this.method = "next", this.next = r.finallyLoc, L) : this.complete(a);
        },
        complete: function(t, e) {
            if ("throw" === t.type) throw t.arg;
            return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), L;
        },
        finish: function(t) {
            for(var e = this.tryEntries.length - 1; e >= 0; --e){
                var n = this.tryEntries[e];
                if (n.finallyLoc === t) return this.complete(n.completion, n.afterLoc), H(n), L;
            }
        },
        catch: function(t) {
            for(var e = this.tryEntries.length - 1; e >= 0; --e){
                var n = this.tryEntries[e];
                if (n.tryLoc === t) {
                    var i = n.completion;
                    if ("throw" === i.type) {
                        var r = i.arg;
                        H(n);
                    }
                    return r;
                }
            }
            throw Error("illegal catch attempt");
        },
        delegateYield: function(t, n, i) {
            return this.delegate = {
                iterator: z(t),
                resultName: n,
                nextLoc: i
            }, "next" === this.method && (this.arg = e), L;
        }
    }, n;
}
module.exports = f;
module.exports.__esModule = !0;
module.exports.default = module.exports;
