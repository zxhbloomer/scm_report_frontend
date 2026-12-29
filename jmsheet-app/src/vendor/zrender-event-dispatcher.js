import i from "./zrender-eventful.js";
import r from "./zrender-env.js";
import { isCanvasEl as o, transformCoordWithViewport as s } from "./zrender-viewport-coordinate-transform.js";
export const Dispatcher = i;
var l = "undefined" != typeof window && !!window.addEventListener, c = /^(?:mouse|pointer|contextmenu|drag|drop)|click/, u = [];
function A(t, e, n, i) {
    return n = n || {}, i || !r.canvasSupported ? h(t, e, n) : r.browser.firefox && null != e.layerX && e.layerX !== e.offsetX ? (n.zrX = e.layerX, n.zrY = e.layerY) : null != e.offsetX ? (n.zrX = e.offsetX, n.zrY = e.offsetY) : h(t, e, n), n;
}
function h(t, e, n) {
    if (r.domSupported && t.getBoundingClientRect) {
        var i = e.clientX, a = e.clientY;
        if (o(t)) {
            var l = t.getBoundingClientRect();
            return n.zrX = i - l.left, void (n.zrY = a - l.top);
        }
        if (s(u, t, i, a)) return n.zrX = u[0], void (n.zrY = u[1]);
    }
    n.zrX = n.zrY = 0;
}
function d(t) {
    return t || window.event;
}
var f = l ? function(t) {
    t.preventDefault();
    t.stopPropagation();
    t.cancelBubble = !0;
} : function(t) {
    t.returnValue = !1;
    t.cancelBubble = !0;
};
export const clientToLocal = A;
export const getNativeEvent = d;
export const normalizeEvent = function(t, e, n) {
    if (null != (e = d(e)).zrX) return e;
    var i = e.type;
    if (i && i.indexOf("touch") >= 0) {
        var r = "touchend" !== i ? e.targetTouches[0] : e.changedTouches[0];
        r && A(t, r, e, n);
    } else A(t, e, e, n), e.zrDelta = e.wheelDelta ? e.wheelDelta / 120 : -(e.detail || 0) / 3;
    var a = e.button;
    return null == e.which && void 0 !== a && c.test(e.type) && (e.which = 1 & a ? 1 : 2 & a ? 3 : 4 & a ? 2 : 0), e;
};
export const addEventListener = function(t, e, n, i) {
    l ? t.addEventListener(e, n, i) : t.attachEvent("on" + e, n);
};
export const removeEventListener = function(t, e, n, i) {
    l ? t.removeEventListener(e, n, i) : t.detachEvent("on" + e, n);
};
export const stop = f;
export const isMiddleOrRightButtonOnMouseUpDown = function(t) {
    return 2 === t.which || 3 === t.which;
};
export const notLeftMouse = function(t) {
    return t.which > 1;
};
