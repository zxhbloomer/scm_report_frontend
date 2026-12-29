import r from "./zrender-env.js";
var i, a = "urn:schemas-microsoft-com:vml", o = "undefined" == typeof window ? null : window, s = !1, l = o && o.document;
if (l && !r.canvasSupported) try {
    !l.namespaces.zrvml && l.namespaces.add("zrvml", a);
    i = function(t) {
        return l.createElement("<zrvml:" + t + ' class="zrvml">');
    };
} catch (t) {
    i = function(t) {
        return l.createElement("<" + t + ' xmlns="' + a + '" class="zrvml">');
    };
}
export const doc = l;
export const createNode = function(t) {
    return i(t);
};
export const initVML = function() {
    if (!s && l) {
        s = !0;
        var t = l.styleSheets;
        t.length < 31 ? l.createStyleSheet().addRule(".zrvml", "behavior:url(#default#VML)") : t[0].addRule(".zrvml", "behavior:url(#default#VML)");
    }
};
