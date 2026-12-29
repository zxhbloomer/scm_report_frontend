import Animator from "./echarts-animator.js";
import log from "./zrender-debug-logger.js";
import * as util from "./zrender-util.js";
var i = Animator, r = log, a = util, o = a.isString, s = a.isFunction, l = a.isObject, c = a.isArrayLike, u = a.indexOf, A = function() {
    this.animators = [];
};
function h(t, e, n, i, r, a, l, c) {
    o(i) ? (a = r, r = i, i = 0) : s(r) ? (a = r, r = "linear", i = 0) : s(i) ? (a = i, i = 0) : s(n) ? (a = n, n = 500) : n || (n = 500);
    t.stopAnimation();
    d(t, "", t, e, n, i, c);
    var u = t.animators.slice(), A = u.length;
    function h() {
        --A || a && a();
    }
    A || a && a();
    for(var f = 0; f < u.length; f++)u[f].done(h).start(r, l);
}
function d(t, e, n, i, r, a, o) {
    var s = {}, u = 0;
    for(var A in i)i.hasOwnProperty(A) && (null != n[A] ? l(i[A]) && !c(i[A]) ? d(t, e ? e + "." + A : A, n[A], i[A], r, a, o) : (o ? (s[A] = n[A], f(t, e, A, i[A])) : s[A] = i[A], u++) : null == i[A] || o || f(t, e, A, i[A]));
    u > 0 && t.animate(e, !1).when(null == r ? 500 : r, s).delay(a || 0);
}
function f(t, e, n, i) {
    if (e) {
        var r = {};
        r[e] = {};
        r[e][n] = i;
        t.attr(r);
    } else t.attr(n, i);
}
A.prototype = {
    constructor: A,
    animate: function(t, e) {
        var n, a = !1, o = this, s = this.__zr;
        if (t) {
            var l = t.split("."), c = o;
            a = "shape" === l[0];
            for(var A = 0, h = l.length; A < h; A++)c && (c = c[l[A]]);
            c && (n = c);
        } else n = o;
        if (n) {
            var d = o.animators, f = new i(n, e);
            return f.during(function(t) {
                o.dirty(a);
            }).done(function() {
                d.splice(u(d, f), 1);
            }), d.push(f), s && s.animation.addAnimator(f), f;
        }
        r('Property "' + t + '" is not existed in element ' + o.id);
    },
    stopAnimation: function(t) {
        for(var e = this.animators, n = e.length, i = 0; i < n; i++)e[i].stop(t);
        return e.length = 0, this;
    },
    animateTo: function(t, e, n, i, r, a) {
        h(this, t, e, n, i, r, a);
    },
    animateFrom: function(t, e, n, i, r, a) {
        h(this, t, e, n, i, r, a, !0);
    }
};
var p = A;
export default p;
