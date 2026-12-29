"use strict";
function i(t, e, n, i, r, a, o, s) {
    var l, c = "function" == typeof t ? t.options : t;
    if (e && (c.render = e, c.staticRenderFns = n, c._compiled = !0), i && (c.functional = !0), a && (c._scopeId = "data-v-" + a), o ? (l = function(t) {
        (t = t || this.$vnode && this.$vnode.ssrContext || this.parent && this.parent.$vnode && this.parent.$vnode.ssrContext) || "undefined" == typeof __VUE_SSR_CONTEXT__ || (t = __VUE_SSR_CONTEXT__);
        r && r.call(this, t);
        t && t._registeredComponents && t._registeredComponents.add(o);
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
__webpack_require__.d(exports, "a", function() {
    return i;
});
