import * as i from "./zrender-util.js";
import r from "./zrender-env.js";
import * as dep47 from "./echarts-data-normalization.js";
var a = (0, dep47.makeInner)(), o = i.each;
function s(t, e, n) {
    t.handler("leave", null, n);
}
function l(t, e, n, i) {
    e.handler(t, n, i);
}
export const register = function(t, e, n) {
    if (!r.node) {
        var c = e.getZr();
        a(c).records || (a(c).records = {});
        (function(t, e) {
            if (a(t).initialized) return;
            function n(n, i) {
                t.on(n, function(n) {
                    var r = function(t) {
                        var e = {
                            showTip: [],
                            hideTip: []
                        }, n = function(i) {
                            var r = e[i.type];
                            r ? r.push(i) : (i.dispatchAction = n, t.dispatchAction(i));
                        };
                        return {
                            dispatchAction: n,
                            pendings: e
                        };
                    }(e);
                    o(a(t).records, function(t) {
                        t && i(t, n, r.dispatchAction);
                    });
                    (function(t, e) {
                        var n, i = t.showTip.length, r = t.hideTip.length;
                        i ? n = t.showTip[i - 1] : r && (n = t.hideTip[r - 1]);
                        n && (n.dispatchAction = null, e.dispatchAction(n));
                    })(r.pendings, e);
                });
            }
            a(t).initialized = !0;
            n("click", i.curry(l, "click"));
            n("mousemove", i.curry(l, "mousemove"));
            n("globalout", s);
        })(c, e);
        (a(c).records[t] || (a(c).records[t] = {})).handler = n;
    }
};
export const unregister = function(t, e) {
    if (!r.node) {
        var n = e.getZr();
        (a(n).records || {})[t] && (a(n).records[t] = null);
    }
};
