import * as i from "./zrender-util.js";
export const createWrap = function() {
    var t, e = [], n = {};
    return {
        add: function(t, r, a, o, s) {
            return i.isString(o) && (s = o, o = 0), !n[t.id] && (n[t.id] = 1, e.push({
                el: t,
                target: r,
                time: a,
                delay: o,
                easing: s
            }), !0);
        },
        done: function(e) {
            return t = e, this;
        },
        start: function() {
            for(var i = e.length, r = 0, a = e.length; r < a; r++){
                var o = e[r];
                o.el.animateTo(o.target, o.time, o.delay, o.easing, s);
            }
            return this;
            function s() {
                --i || (e.length = 0, n = {}, t && t());
            }
        }
    };
};
