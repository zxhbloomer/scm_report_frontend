import * as i from "./xss-default-whitelist.js";
import r from "./echarts-style-text-compiler.js";
import "./zrender-array-string-utils.js";
function a(t) {
    return null == t;
}
function o(t) {
    (t = function(t) {
        var e = {};
        for(var n in t)e[n] = t[n];
        return e;
    }(t || {})).whiteList = t.whiteList || i.whiteList;
    t.onAttr = t.onAttr || i.onAttr;
    t.onIgnoreAttr = t.onIgnoreAttr || i.onIgnoreAttr;
    t.safeAttrValue = t.safeAttrValue || i.safeAttrValue;
    this.options = t;
}
o.prototype.process = function(t) {
    if (!(t = (t = t || "").toString())) return "";
    var e = this.options, n = e.whiteList, i = e.onAttr, o = e.onIgnoreAttr, s = e.safeAttrValue;
    return r(t, function(t, e, r, l, c) {
        var u = n[r], A = !1;
        if (!0 === u ? A = u : "function" == typeof u ? A = u(l) : u instanceof RegExp && (A = u.test(l)), !0 !== A && (A = !1), l = s(r, l)) {
            var h, d = {
                position: e,
                sourcePosition: t,
                source: c,
                isWhite: A
            };
            return A ? a(h = i(r, l, d)) ? r + ":" + l : h : a(h = o(r, l, d)) ? void 0 : h;
        }
    });
};
export default o;
