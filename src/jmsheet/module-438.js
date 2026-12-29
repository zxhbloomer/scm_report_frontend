"use strict";
var i = require("./module-145.js"), r = require("./module-267.js"), a = require("./module-439.js"), o = require("./module-122.js"), s = require("./module-273.js"), l = require("./module-186.js"), c = require("./module-147.js"), u = require("./module-334.js"), A = require("./module-270.js"), h = require("./module-440.js"), d = require("./module-68.js"), f = require("./module-342.js").fastKey, p = require("./module-164.js"), g = p.set, v = p.getterFor;
module.exports = {
    getConstructor: function(t, e, n, u) {
        var A = t(function(t, r) {
            s(t, h);
            g(t, {
                type: e,
                index: i(null),
                first: null,
                last: null,
                size: 0
            });
            d || (t.size = 0);
            l(r) || c(r, t[u], {
                that: t,
                AS_ENTRIES: n
            });
        }), h = A.prototype, p = v(e), m = function(t, e, n) {
            var i, r, a = p(t), o = y(t, e);
            return o ? o.value = n : (a.last = o = {
                index: r = f(e, !0),
                key: e,
                value: n,
                previous: i = a.last,
                next: null,
                removed: !1
            }, a.first || (a.first = o), i && (i.next = o), d ? a.size++ : t.size++, "F" !== r && (a.index[r] = o)), t;
        }, y = function(t, e) {
            var n, i = p(t), r = f(e);
            if ("F" !== r) return i.index[r];
            for(n = i.first; n; n = n.next)if (n.key === e) return n;
        };
        return a(h, {
            clear: function() {
                for(var t = p(this), e = t.first; e;)e.removed = !0, e.previous && (e.previous = e.previous.next = null), e = e.next;
                t.first = t.last = null;
                t.index = i(null);
                d ? t.size = 0 : this.size = 0;
            },
            delete: function(t) {
                var e = this, n = p(e), i = y(e, t);
                if (i) {
                    var r = i.next, a = i.previous;
                    delete n.index[i.index];
                    i.removed = !0;
                    a && (a.next = r);
                    r && (r.previous = a);
                    n.first === i && (n.first = r);
                    n.last === i && (n.last = a);
                    d ? n.size-- : e.size--;
                }
                return !!i;
            },
            forEach: function(t) {
                for(var e, n = p(this), i = o(t, arguments.length > 1 ? arguments[1] : void 0); e = e ? e.next : n.first;)for(i(e.value, e.key, this); e && e.removed;)e = e.previous;
            },
            has: function(t) {
                return !!y(this, t);
            }
        }), a(h, n ? {
            get: function(t) {
                var e = y(this, t);
                return e && e.value;
            },
            set: function(t, e) {
                return m(this, 0 === t ? 0 : t, e);
            }
        } : {
            add: function(t) {
                return m(this, t = 0 === t ? 0 : t, t);
            }
        }), d && r(h, "size", {
            configurable: !0,
            get: function() {
                return p(this).size;
            }
        }), A;
    },
    setStrong: function(t, e, n) {
        var i = e + " Iterator", r = v(e), a = v(i);
        u(t, e, function(t, e) {
            g(this, {
                type: i,
                target: t,
                state: r(t),
                kind: e,
                last: null
            });
        }, function() {
            for(var t = a(this), e = t.kind, n = t.last; n && n.removed;)n = n.previous;
            return t.target && (t.last = n = n ? n.next : t.state.first) ? A("keys" === e ? n.key : "values" === e ? n.value : [
                n.key,
                n.value
            ], !1) : (t.target = null, A(void 0, !0));
        }, n ? "entries" : "values", !n, !0);
        h(e);
    }
};
