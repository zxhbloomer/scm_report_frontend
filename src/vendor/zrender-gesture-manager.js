import * as i from "./zrender-util.js";
import * as r from "./zrender-vector2.js";
import a from "./zrender-draggable-event-mixin.js";
import o from "./zrender-eventful.js";
import * as s from "./zrender-event-dispatcher.js";
import l from "./zrender-pinch-recognizer.js";
var c = "silent";
function u() {
    s.stop(this.event);
}
function A() {}
A.prototype.dispose = function() {};
var h = [
    "click",
    "dblclick",
    "mousewheel",
    "mouseout",
    "mouseup",
    "mousedown",
    "mousemove",
    "contextmenu"
], d = function(t, e, n, i) {
    o.call(this);
    this.storage = t;
    this.painter = e;
    this.painterRoot = i;
    n = n || new A;
    this.proxy = null;
    this._hovered = {};
    this._lastTouchMoment;
    this._lastX;
    this._lastY;
    this._gestureMgr;
    a.call(this);
    this.setHandlerProxy(n);
};
function f(t, e, n) {
    if (t[t.rectHover ? "rectContain" : "contain"](e, n)) {
        for(var i, r = t; r;){
            if (r.clipPath && !r.clipPath.contain(e, n)) return !1;
            r.silent && (i = !0);
            r = r.parent;
        }
        return !i || c;
    }
    return !1;
}
function p(t, e, n) {
    var i = t.painter;
    return e < 0 || e > i.getWidth() || n < 0 || n > i.getHeight();
}
d.prototype = {
    constructor: d,
    setHandlerProxy: function(t) {
        this.proxy && this.proxy.dispose();
        t && (i.each(h, function(e) {
            t.on && t.on(e, this[e], this);
        }, this), t.handler = this);
        this.proxy = t;
    },
    mousemove: function(t) {
        var e = t.zrX, n = t.zrY, i = p(this, e, n), r = this._hovered, a = r.target;
        a && !a.__zr && (a = (r = this.findHover(r.x, r.y)).target);
        var o = this._hovered = i ? {
            x: e,
            y: n
        } : this.findHover(e, n), s = o.target, l = this.proxy;
        l.setCursor && l.setCursor(s ? s.cursor : "default");
        a && s !== a && this.dispatchToElement(r, "mouseout", t);
        this.dispatchToElement(o, "mousemove", t);
        s && s !== a && this.dispatchToElement(o, "mouseover", t);
    },
    mouseout: function(t) {
        var e = t.zrEventControl, n = t.zrIsToLocalDOM;
        "only_globalout" !== e && this.dispatchToElement(this._hovered, "mouseout", t);
        "no_globalout" !== e && !n && this.trigger("globalout", {
            type: "globalout",
            event: t
        });
    },
    resize: function(t) {
        this._hovered = {};
    },
    dispatch: function(t, e) {
        var n = this[t];
        n && n.call(this, e);
    },
    dispose: function() {
        this.proxy.dispose();
        this.storage = this.proxy = this.painter = null;
    },
    setCursorStyle: function(t) {
        var e = this.proxy;
        e.setCursor && e.setCursor(t);
    },
    dispatchToElement: function(t, e, n) {
        var i = (t = t || {}).target;
        if (!i || !i.silent) {
            for(var r = "on" + e, a = function(t, e, n) {
                return {
                    type: t,
                    event: n,
                    target: e.target,
                    topTarget: e.topTarget,
                    cancelBubble: !1,
                    offsetX: n.zrX,
                    offsetY: n.zrY,
                    gestureEvent: n.gestureEvent,
                    pinchX: n.pinchX,
                    pinchY: n.pinchY,
                    pinchScale: n.pinchScale,
                    wheelDelta: n.zrDelta,
                    zrByTouch: n.zrByTouch,
                    which: n.which,
                    stop: u
                };
            }(e, t, n); i && (i[r] && (a.cancelBubble = i[r].call(i, a)), i.trigger(e, a), i = i.parent, !a.cancelBubble););
            a.cancelBubble || (this.trigger(e, a), this.painter && this.painter.eachOtherLayer(function(t) {
                "function" == typeof t[r] && t[r].call(t, a);
                t.trigger && t.trigger(e, a);
            }));
        }
    },
    findHover: function(t, e, n) {
        for(var i = this.storage.getDisplayList(), r = {
            x: t,
            y: e
        }, a = i.length - 1; a >= 0; a--){
            var o;
            if (i[a] !== n && !i[a].ignore && (o = f(i[a], t, e)) && (!r.topTarget && (r.topTarget = i[a]), o !== c)) {
                r.target = i[a];
                break;
            }
        }
        return r;
    },
    processGesture: function(t, e) {
        this._gestureMgr || (this._gestureMgr = new l);
        var n = this._gestureMgr;
        "start" === e && n.clear();
        var i = n.recognize(t, this.findHover(t.zrX, t.zrY, null).target, this.proxy.dom);
        if ("end" === e && n.clear(), i) {
            var r = i.type;
            t.gestureEvent = r;
            this.dispatchToElement({
                target: i.target
            }, r, i.event);
        }
    }
};
i.each([
    "click",
    "mousedown",
    "mouseup",
    "mousewheel",
    "dblclick",
    "contextmenu"
], function(t) {
    d.prototype[t] = function(e) {
        var n, i, a = e.zrX, o = e.zrY, s = p(this, a, o);
        if ("mouseup" === t && s || (i = (n = this.findHover(a, o)).target), "mousedown" === t) this._downEl = i, this._downPoint = [
            e.zrX,
            e.zrY
        ], this._upEl = i;
        else if ("mouseup" === t) this._upEl = i;
        else if ("click" === t) {
            if (this._downEl !== this._upEl || !this._downPoint || r.dist(this._downPoint, [
                e.zrX,
                e.zrY
            ]) > 4) return;
            this._downPoint = null;
        }
        this.dispatchToElement(n, t, e);
    };
});
i.mixin(d, o);
i.mixin(d, a);
var g = d;
export default g;
