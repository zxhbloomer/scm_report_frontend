import * as a from "./zrender-event-dispatcher.js";
import * as u from "./zrender-util.js";
import A from "./zrender-eventful.js";
import h from "./zrender-env.js";
var i, r, o = a.addEventListener, s = a.removeEventListener, l = a.normalizeEvent, c = a.getNativeEvent, d = h.domSupported, f = (r = {
    pointerdown: 1,
    pointerup: 1,
    pointermove: 1,
    pointerout: 1
}, {
    mouse: i = [
        "click",
        "dblclick",
        "mousewheel",
        "mouseout",
        "mouseup",
        "mousedown",
        "mousemove",
        "contextmenu"
    ],
    touch: [
        "touchstart",
        "touchend",
        "touchmove"
    ],
    pointer: u.map(i, function(t) {
        var e = t.replace("mouse", "pointer");
        return r.hasOwnProperty(e) ? e : t;
    })
}), p = {
    mouse: [
        "mousemove",
        "mouseup"
    ],
    pointer: [
        "pointermove",
        "pointerup"
    ]
};
function g(t) {
    return "mousewheel" === t && h.browser.firefox ? "DOMMouseScroll" : t;
}
function v(t) {
    var e = t.pointerType;
    return "pen" === e || "touch" === e;
}
function m(t) {
    t && (t.zrByTouch = !0);
}
function y(t, e) {
    for(var n = e, i = !1; n && 9 !== n.nodeType && !(i = n.domBelongToZr || n !== e && n === t.painterRoot);)n = n.parentNode;
    return i;
}
function w(t, e) {
    this.type = e.type;
    this.target = this.currentTarget = t.dom;
    this.pointerType = e.pointerType;
    this.clientX = e.clientX;
    this.clientY = e.clientY;
}
var b = w.prototype;
b.stopPropagation = b.stopImmediatePropagation = b.preventDefault = u.noop;
var x = {
    mousedown: function(t) {
        t = l(this.dom, t);
        this._mayPointerCapture = [
            t.zrX,
            t.zrY
        ];
        this.trigger("mousedown", t);
    },
    mousemove: function(t) {
        t = l(this.dom, t);
        var e = this._mayPointerCapture;
        !e || t.zrX === e[0] && t.zrY === e[1] || I(this, !0);
        this.trigger("mousemove", t);
    },
    mouseup: function(t) {
        t = l(this.dom, t);
        I(this, !1);
        this.trigger("mouseup", t);
    },
    mouseout: function(t) {
        t = l(this.dom, t);
        this._pointerCapturing && (t.zrEventControl = "no_globalout");
        var e = t.toElement || t.relatedTarget;
        t.zrIsToLocalDOM = y(this, e);
        this.trigger("mouseout", t);
    },
    touchstart: function(t) {
        m(t = l(this.dom, t));
        this._lastTouchMoment = new Date;
        this.handler.processGesture(t, "start");
        x.mousemove.call(this, t);
        x.mousedown.call(this, t);
    },
    touchmove: function(t) {
        m(t = l(this.dom, t));
        this.handler.processGesture(t, "change");
        x.mousemove.call(this, t);
    },
    touchend: function(t) {
        m(t = l(this.dom, t));
        this.handler.processGesture(t, "end");
        x.mouseup.call(this, t);
        +new Date - this._lastTouchMoment < 300 && x.click.call(this, t);
    },
    pointerdown: function(t) {
        x.mousedown.call(this, t);
    },
    pointermove: function(t) {
        v(t) || x.mousemove.call(this, t);
    },
    pointerup: function(t) {
        x.mouseup.call(this, t);
    },
    pointerout: function(t) {
        v(t) || x.mouseout.call(this, t);
    }
};
u.each([
    "click",
    "mousewheel",
    "dblclick",
    "contextmenu"
], function(t) {
    x[t] = function(e) {
        e = l(this.dom, e);
        this.trigger(t, e);
    };
});
var B = {
    pointermove: function(t) {
        v(t) || B.mousemove.call(this, t);
    },
    pointerup: function(t) {
        B.mouseup.call(this, t);
    },
    mousemove: function(t) {
        this.trigger("mousemove", t);
    },
    mouseup: function(t) {
        var e = this._pointerCapturing;
        I(this, !1);
        this.trigger("mouseup", t);
        e && (t.zrEventControl = "only_globalout", this.trigger("mouseout", t));
    }
};
function C(t, e) {
    var n = e.domHandlers;
    h.pointerEventsSupported ? u.each(f.pointer, function(i) {
        S(e, i, function(e) {
            n[i].call(t, e);
        });
    }) : (h.touchEventsSupported && u.each(f.touch, function(i) {
        S(e, i, function(r) {
            n[i].call(t, r);
            (function(t) {
                t.touching = !0;
                null != t.touchTimer && (clearTimeout(t.touchTimer), t.touchTimer = null);
                t.touchTimer = setTimeout(function() {
                    t.touching = !1;
                    t.touchTimer = null;
                }, 700);
            })(e);
        });
    }), u.each(f.mouse, function(i) {
        S(e, i, function(r) {
            r = c(r);
            e.touching || n[i].call(t, r);
        });
    }));
}
function _(t, e) {
    function n(n) {
        S(e, n, function(i) {
            i = c(i);
            y(t, i.target) || (i = function(t, e) {
                return l(t.dom, new w(t, e), !0);
            }(t, i), e.domHandlers[n].call(t, i));
        }, {
            capture: !0
        });
    }
    h.pointerEventsSupported ? u.each(p.pointer, n) : h.touchEventsSupported || u.each(p.mouse, n);
}
function S(t, e, n, i) {
    t.mounted[e] = n;
    t.listenerOpts[e] = i;
    o(t.domTarget, g(e), n, i);
}
function k(t) {
    var e = t.mounted;
    for(var n in e)e.hasOwnProperty(n) && s(t.domTarget, g(n), e[n], t.listenerOpts[n]);
    t.mounted = {};
}
function I(t, e) {
    if (t._mayPointerCapture = null, d && t._pointerCapturing ^ e) {
        t._pointerCapturing = e;
        var n = t._globalHandlerScope;
        e ? _(t, n) : k(n);
    }
}
function L(t, e) {
    this.domTarget = t;
    this.domHandlers = e;
    this.mounted = {};
    this.listenerOpts = {};
    this.touchTimer = null;
    this.touching = !1;
}
function M(t, e) {
    A.call(this);
    this.dom = t;
    this.painterRoot = e;
    this._localHandlerScope = new L(t, x);
    d && (this._globalHandlerScope = new L(document, B));
    this._pointerCapturing = !1;
    this._mayPointerCapture = null;
    C(this, this._localHandlerScope);
}
var T = M.prototype;
T.dispose = function() {
    k(this._localHandlerScope);
    d && k(this._globalHandlerScope);
};
T.setCursor = function(t) {
    this.dom.style && (this.dom.style.cursor = t || "default");
};
u.mixin(M, A);
var D = M;
export default D;
