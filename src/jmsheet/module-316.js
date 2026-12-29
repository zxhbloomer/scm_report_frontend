"use strict";
var t = module, e = exports;
function n(id) { switch (id) {
case 158: return require("./module-158.js");
case 389: return require("./module-389.js");
case 161: return require("./module-161.js");
case 280: return require("./module-280.js");
} throw new Error("unmapped webpack module "+id); }
n.d = function(obj, key, getter) { Object.defineProperty(obj, key, { enumerable: true, get: getter }); };
n.n = function(mod) { var value = mod && mod.__esModule ? mod.default : mod; var g = function() { return value; }; g.a = value; return g; };

(function(t, i) {
    n.d(e, "a", function() {
        return se;
    });
    var r = n(158), a = n.n(r), o = n(389), s = n.n(o), l = "object" == typeof t && t && t.Object === Object && t, c = "object" == typeof self && self && self.Object === Object && self, u = l || c || Function("return this")(), A = u.Symbol, h = Object.prototype, d = h.hasOwnProperty, f = h.toString, p = A ? A.toStringTag : void 0;
    var g = Object.prototype.toString;
    var v = "[object Null]", m = "[object Undefined]", y = A ? A.toStringTag : void 0;
    function w(t) {
        return null == t ? void 0 === t ? m : v : y && y in Object(t) ? function(t) {
            var e = d.call(t, p), n = t[p];
            try {
                t[p] = void 0;
                var i = !0;
            } catch (t) {}
            var r = f.call(t);
            return i && (e ? t[p] = n : delete t[p]), r;
        }(t) : function(t) {
            return g.call(t);
        }(t);
    }
    function b(t) {
        return null != t && "object" == typeof t;
    }
    var x = "[object Symbol]";
    var B = Array.isArray, C = /\s/;
    var _ = /^\s+/;
    function S(t) {
        return t ? t.slice(0, function(t) {
            for(var e = t.length; e-- && C.test(t.charAt(e)););
            return e;
        }(t) + 1).replace(_, "") : t;
    }
    function k(t) {
        var e = typeof t;
        return null != t && ("object" == e || "function" == e);
    }
    var I = NaN, L = /^[-+]0x[0-9a-f]+$/i, M = /^0b[01]+$/i, T = /^0o[0-7]+$/i, D = parseInt;
    function F(t) {
        if ("number" == typeof t) return t;
        if (function(t) {
            return "symbol" == typeof t || b(t) && w(t) == x;
        }(t)) return I;
        if (k(t)) {
            var e = "function" == typeof t.valueOf ? t.valueOf() : t;
            t = k(e) ? e + "" : e;
        }
        if ("string" != typeof t) return 0 === t ? t : +t;
        t = S(t);
        var n = M.test(t);
        return n || T.test(t) ? D(t.slice(2), n ? 2 : 8) : L.test(t) ? I : +t;
    }
    function E(t) {
        return t;
    }
    var O = "[object AsyncFunction]", P = "[object Function]", N = "[object GeneratorFunction]", U = "[object Proxy]";
    function Q(t) {
        if (!k(t)) return !1;
        var e = w(t);
        return e == P || e == N || e == O || e == U;
    }
    var R, H = u["__core-js_shared__"], j = (R = /[^.]+$/.exec(H && H.keys && H.keys.IE_PROTO || "")) ? "Symbol(src)_1." + R : "";
    var z = Function.prototype.toString;
    var V = /^\[object .+?Constructor\]$/, G = Function.prototype, W = Object.prototype, K = G.toString, q = W.hasOwnProperty, X = RegExp("^" + K.call(q).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
    function Y(t) {
        return !(!k(t) || (e = t, j && j in e)) && (Q(t) ? X : V).test(function(t) {
            if (null != t) {
                try {
                    return z.call(t);
                } catch (t) {}
                try {
                    return t + "";
                } catch (t) {}
            }
            return "";
        }(t));
        var e;
    }
    var J = Date.now;
    var Z, $, tt, et = function() {
        try {
            var t = Y(e = function(t, e) {
                return null == t ? void 0 : t[e];
            }(Object, "defineProperty")) ? e : void 0;
            return t({}, "", {}), t;
        } catch (t) {}
        var e;
    }(), nt = et, it = nt ? function(t, e) {
        return nt(t, "toString", {
            configurable: !0,
            enumerable: !1,
            value: (n = e, function() {
                return n;
            }),
            writable: !0
        });
        var n;
    } : E, rt = (Z = it, $ = 0, tt = 0, function() {
        var t = J(), e = 16 - (t - tt);
        if (tt = t, e > 0) {
            if (++$ >= 800) return arguments[0];
        } else $ = 0;
        return Z.apply(void 0, arguments);
    }), at = rt, ot = 9007199254740991, st = /^(?:0|[1-9]\d*)$/;
    function lt(t, e) {
        var n = typeof t;
        return !!(e = null == e ? ot : e) && ("number" == n || "symbol" != n && st.test(t)) && t > -1 && t % 1 == 0 && t < e;
    }
    function ct(t, e, n) {
        "__proto__" == e && nt ? nt(t, e, {
            configurable: !0,
            enumerable: !0,
            value: n,
            writable: !0
        }) : t[e] = n;
    }
    function ut(t, e) {
        return t === e || t != t && e != e;
    }
    var At = Object.prototype.hasOwnProperty;
    function ht(t, e, n) {
        var i = t[e];
        At.call(t, e) && ut(i, n) && (void 0 !== n || e in t) || ct(t, e, n);
    }
    var dt = Math.max;
    function ft(t, e) {
        return at(function(t, e, n) {
            return e = dt(void 0 === e ? t.length - 1 : e, 0), function() {
                for(var i = arguments, r = -1, a = dt(i.length - e, 0), o = Array(a); ++r < a;)o[r] = i[e + r];
                r = -1;
                for(var s = Array(e + 1); ++r < e;)s[r] = i[r];
                return s[e] = n(o), function(t, e, n) {
                    switch(n.length){
                        case 0:
                            return t.call(e);
                        case 1:
                            return t.call(e, n[0]);
                        case 2:
                            return t.call(e, n[0], n[1]);
                        case 3:
                            return t.call(e, n[0], n[1], n[2]);
                    }
                    return t.apply(e, n);
                }(t, this, s);
            };
        }(t, e, E), t + "");
    }
    var pt = 9007199254740991;
    function gt(t) {
        return "number" == typeof t && t > -1 && t % 1 == 0 && t <= pt;
    }
    function vt(t) {
        return null != t && gt(t.length) && !Q(t);
    }
    var mt = Object.prototype;
    function yt(t) {
        var e = t && t.constructor;
        return t === ("function" == typeof e && e.prototype || mt);
    }
    function wt(t) {
        return b(t) && "[object Arguments]" == w(t);
    }
    var bt = Object.prototype, xt = bt.hasOwnProperty, Bt = bt.propertyIsEnumerable, Ct = wt(function() {
        return arguments;
    }()) ? wt : function(t) {
        return b(t) && xt.call(t, "callee") && !Bt.call(t, "callee");
    }, _t = Ct;
    var St = "object" == typeof exports && exports && !exports.nodeType && exports, kt = St && "object" == typeof i && i && !i.nodeType && i, It = kt && kt.exports === St ? u.Buffer : void 0, Lt = (It ? It.isBuffer : void 0) || function() {
        return !1;
    }, Mt = {};
    Mt["[object Float32Array]"] = Mt["[object Float64Array]"] = Mt["[object Int8Array]"] = Mt["[object Int16Array]"] = Mt["[object Int32Array]"] = Mt["[object Uint8Array]"] = Mt["[object Uint8ClampedArray]"] = Mt["[object Uint16Array]"] = Mt["[object Uint32Array]"] = !0, Mt["[object Arguments]"] = Mt["[object Array]"] = Mt["[object ArrayBuffer]"] = Mt["[object Boolean]"] = Mt["[object DataView]"] = Mt["[object Date]"] = Mt["[object Error]"] = Mt["[object Function]"] = Mt["[object Map]"] = Mt["[object Number]"] = Mt["[object Object]"] = Mt["[object RegExp]"] = Mt["[object Set]"] = Mt["[object String]"] = Mt["[object WeakMap]"] = !1;
    var Tt = "object" == typeof exports && exports && !exports.nodeType && exports, Dt = Tt && "object" == typeof i && i && !i.nodeType && i, Ft = Dt && Dt.exports === Tt && l.process, Et = function() {
        try {
            var t = Dt && Dt.require && Dt.require("util").types;
            return t || Ft && Ft.binding && Ft.binding("util");
        } catch (t) {}
    }(), Ot = Et && Et.isTypedArray, Pt = Ot ? function(t) {
        return function(e) {
            return t(e);
        };
    }(Ot) : function(t) {
        return b(t) && gt(t.length) && !!Mt[w(t)];
    }, Nt = Pt, Ut = Object.prototype.hasOwnProperty;
    function Qt(t, e) {
        var n = B(t), i = !n && _t(t), r = !n && !i && Lt(t), a = !n && !i && !r && Nt(t), o = n || i || r || a, s = o ? function(t, e) {
            for(var n = -1, i = Array(t); ++n < t;)i[n] = e(n);
            return i;
        }(t.length, String) : [], l = s.length;
        for(var c in t)!e && !Ut.call(t, c) || o && ("length" == c || r && ("offset" == c || "parent" == c) || a && ("buffer" == c || "byteLength" == c || "byteOffset" == c) || lt(c, l)) || s.push(c);
        return s;
    }
    var Rt = function(t, e) {
        return function(n) {
            return t(e(n));
        };
    }(Object.keys, Object), Ht = Rt, jt = Object.prototype.hasOwnProperty;
    function zt(t) {
        return vt(t) ? Qt(t) : function(t) {
            if (!yt(t)) return Ht(t);
            var e = [];
            for(var n in Object(t))jt.call(t, n) && "constructor" != n && e.push(n);
            return e;
        }(t);
    }
    var Vt, Gt = Object.prototype.hasOwnProperty, Wt = (Vt = function(t, e) {
        if (yt(e) || vt(e)) !function(t, e, n, i) {
            var r = !n;
            n || (n = {});
            for(var a = -1, o = e.length; ++a < o;){
                var s = e[a], l = i ? i(n[s], t[s], s, n, t) : void 0;
                void 0 === l && (l = t[s]), r ? ct(n, s, l) : ht(n, s, l);
            }
        }(e, zt(e), t);
        else for(var n in e)Gt.call(e, n) && ht(t, n, e[n]);
    }, ft(function(t, e) {
        var n = -1, i = e.length, r = i > 1 ? e[i - 1] : void 0, a = i > 2 ? e[2] : void 0;
        for(r = Vt.length > 3 && "function" == typeof r ? (i--, r) : void 0, a && function(t, e, n) {
            if (!k(n)) return !1;
            var i = typeof e;
            return !!("number" == i ? vt(n) && lt(e, n.length) : "string" == i && e in n) && ut(n[e], t);
        }(e[0], e[1], a) && (r = i < 3 ? void 0 : r, i = 1), t = Object(t); ++n < i;){
            var o = e[n];
            o && Vt(t, o, n, r);
        }
        return t;
    })), Kt = function() {
        return u.Date.now();
    }, qt = Math.max, Xt = Math.min;
    function Yt(t, e, n) {
        var i, r, a, o, s, l, c = 0, u = !1, A = !1, h = !0;
        if ("function" != typeof t) throw new TypeError("Expected a function");
        function d(e) {
            var n = i, a = r;
            return i = r = void 0, c = e, o = t.apply(a, n);
        }
        function f(t) {
            var n = t - l;
            return void 0 === l || n >= e || n < 0 || A && t - c >= a;
        }
        function p() {
            var t = Kt();
            if (f(t)) return g(t);
            s = setTimeout(p, function(t) {
                var n = e - (t - l);
                return A ? Xt(n, a - (t - c)) : n;
            }(t));
        }
        function g(t) {
            return s = void 0, h && i ? d(t) : (i = r = void 0, o);
        }
        function v() {
            var t = Kt(), n = f(t);
            if (i = arguments, r = this, l = t, n) {
                if (void 0 === s) return function(t) {
                    return c = t, s = setTimeout(p, e), u ? d(t) : o;
                }(l);
                if (A) return clearTimeout(s), s = setTimeout(p, e), d(l);
            }
            return void 0 === s && (s = setTimeout(p, e)), o;
        }
        return e = F(e) || 0, k(n) && (u = !!n.leading, a = (A = "maxWait" in n) ? qt(F(n.maxWait) || 0, e) : a, h = "trailing" in n ? !!n.trailing : h), v.cancel = function() {
            void 0 !== s && clearTimeout(s), c = 0, i = l = r = s = void 0;
        }, v.flush = function() {
            return void 0 === s ? o : g(Kt());
        }, v;
    }
    var Jt = function() {
        var t = this, e = t.$createElement;
        return (t._self._c || e)("div", [
            t._t("default", null, {
                images: t.images,
                options: t.options
            })
        ], 2);
    }, Zt = [];
    function $t(t, e, n, i, r, a, o, s) {
        var l, c = "function" == typeof t ? t.options : t;
        if (e && (c.render = e, c.staticRenderFns = n, c._compiled = !0), i && (c.functional = !0), a && (c._scopeId = "data-v-" + a), o ? (l = function(t) {
            (t = t || this.$vnode && this.$vnode.ssrContext || this.parent && this.parent.$vnode && this.parent.$vnode.ssrContext) || "undefined" == typeof __VUE_SSR_CONTEXT__ || (t = __VUE_SSR_CONTEXT__), r && r.call(this, t), t && t._registeredComponents && t._registeredComponents.add(o);
        }, c._ssrRegister = l) : r && (l = s ? function() {
            r.call(this, (c.functional ? this.parent : this).$root.$options.shadowRoot);
        } : r), l) if (c.functional) {
            c._injectStyles = l;
            var u = c.render;
            c.render = function(t, e) {
                return l.call(e), u(t, e);
            };
        } else {
            var A = c.beforeCreate;
            c.beforeCreate = A ? [].concat(A, l) : [
                l
            ];
        }
        return {
            exports: t,
            options: c
        };
    }
    const te = {
        props: {
            images: {
                type: Array
            },
            rebuild: {
                type: Boolean,
                default: !1
            },
            trigger: {},
            options: {
                type: Object
            }
        },
        data: ()=>({}),
        computed: {},
        watch: {
            images () {
                this.$nextTick(()=>{
                    this.onChange();
                });
            },
            trigger: {
                handler () {
                    this.$nextTick(()=>{
                        this.onChange();
                    });
                },
                deep: !0
            },
            options: {
                handler () {
                    this.$nextTick(()=>{
                        this.rebuildViewer();
                    });
                },
                deep: !0
            }
        },
        mounted () {
            this.createViewer();
        },
        unmounted () {
            this.destroyViewer();
        },
        methods: {
            onChange () {
                this.rebuild ? this.rebuildViewer() : this.updateViewer();
            },
            rebuildViewer () {
                this.destroyViewer(), this.createViewer();
            },
            updateViewer () {
                this.$viewer ? (this.$viewer.update(), this.$emit("inited", this.$viewer)) : this.createViewer();
            },
            destroyViewer () {
                this.$viewer && this.$viewer.destroy();
            },
            createViewer () {
                this.$viewer = new a.a(this.$el, this.options), this.$emit("inited", this.$viewer);
            }
        }
    }, ee = {};
    var ne = $t(te, Jt, Zt, !1, ie, null, null, null);
    function ie(t) {
        for(let t in ee)this[t] = ee[t];
    }
    var re = function() {
        return ne.exports;
    }();
    const ae = ({ name: t = "viewer", debug: e = !1 } = {})=>{
        function n(e, n, r = !1, l = !1) {
            s.a.nextTick(()=>{
                l && !function(t) {
                    const e = t.innerHTML.match(/<img([\w\W]+?)[\\/]?>/g), n = e ? e.join("") : void 0;
                    return t.__viewerImageDiffCache === n ? (o("Element change detected, but image(s) has not changed"), !1) : (o("Image change detected"), t.__viewerImageDiffCache = n, !0);
                }(e) || (r || !e[`$${t}`] ? (i(e), e[`$${t}`] = new a.a(e, n), o("Viewer created")) : (e[`$${t}`].update(), o("Viewer updated")));
            });
        }
        function i(e) {
            e[`$${t}`] && (e[`$${t}`].destroy(), delete e[`$${t}`], o("Viewer destroyed"));
        }
        function r(t) {
            t.__viewerMutationObserver && (t.__viewerMutationObserver.disconnect(), delete t.__viewerMutationObserver, o("Observer destroyed"));
        }
        function o() {
            e && console.log(...arguments);
        }
        return {
            bind (t, e, i) {
                o("Viewer bind");
                const a = Yt(n, 50);
                a(t, e.value), function(t, { expression: e }, n, i) {
                    e && /^[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*|\['[^']*?']|\["[^"]*?"]|\[\d+]|\[[A-Za-z_$][\w$]*])*$/.test(e) ? (t.__viewerUnwatch = n.context.$watch(e, (n, r)=>{
                        o("Change detected by watcher: ", e), i(t, n, !0);
                    }, {
                        deep: !0
                    }), o("Watcher created, expression: ", e)) : o("Only simple dot-delimited paths can create watcher");
                }(t, e, i, a), e.modifiers.static || function(t, e, n, i) {
                    r(t);
                    const a = window.MutationObserver || window.WebKitMutationObserver || window.MozMutationObserver;
                    if (!a) return void o("Observer not supported");
                    const s = new a((r)=>{
                        r.forEach((r)=>{
                            o(`Viewer mutation:${r.type}`), n(t, e, i, !0);
                        });
                    });
                    s.observe(t, {
                        attributes: !0,
                        childList: !0,
                        characterData: !0,
                        subtree: !0
                    }), t.__viewerMutationObserver = s, o("Observer created");
                }(t, e.value, a, e.modifiers.rebuild);
            },
            unbind (t, e) {
                o("Viewer unbind"), r(t), function(t) {
                    t.__viewerUnwatch && (t.__viewerUnwatch(), delete t.__viewerUnwatch, o("Watcher destroyed"));
                }(t), i(t);
            }
        };
    }, oe = ({ images: t = [], options: e = {} } = {})=>{
        e = Wt(e, {
            inline: !1
        });
        const n = new (s.a.extend({
            render: (e)=>e("div", {
                    style: {
                        display: "none"
                    },
                    class: [
                        "__viewer-token"
                    ]
                }, t.map((t)=>e("img", {
                        attrs: "string" == typeof t ? {
                            src: t
                        } : t
                    })))
        }));
        n.$mount(), document.body.appendChild(n.$el);
        const i = new a.a(n.$el, e), r = i.destroy.bind(i);
        return i.destroy = function() {
            return r(), n.$destroy(), document.body.removeChild(n.$el), i;
        }, i.show(), n.$el.addEventListener("hidden", function() {
            this.viewer === i && i.destroy();
        }), i;
    };
    var se = {
        install (t, { name: e = "viewer", debug: n = !1, defaultOptions: i } = {}) {
            a.a.setDefaults(i), t.component(e, Wt(re, {
                name: e
            })), t.directive(e, ae({
                name: e,
                debug: n
            })), t.prototype[`$${e}Api`] = oe;
        },
        setDefaults (t) {
            a.a.setDefaults(t);
        }
    };
}).call(this, n(161), n(280)(t));
