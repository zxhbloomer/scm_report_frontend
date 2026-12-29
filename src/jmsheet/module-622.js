"use strict";
var i = require("./module-11.js"), r = ()=>i && i.__esModule ? i.default : i, a = require("./module-29.js"), o = ()=>a && a.__esModule ? a.default : a, s = require("./module-30.js"), l = ()=>s && s.__esModule ? s.default : s, c = require("./module-31.js"), u = ()=>c && c.__esModule ? c.default : c, A = require("./module-39.js"), h = ()=>A && A.__esModule ? A.default : A, d = require("./module-40.js"), f = ()=>d && d.__esModule ? d.default : d, p = require("./module-19.js"), g = ()=>p && p.__esModule ? p.default : p, v = require("./module-35.js"), m = ()=>v && v.__esModule ? v.default : v, y = require("./module-9.js"), w = ()=>y && y.__esModule ? y.default : y, b = require("./module-300.js"), x = ()=>b && b.__esModule ? b.default : b, B = require("./module-7.js"), C = ()=>B && B.__esModule ? B.default : B, _ = require("./module-25.js"), S = ()=>_ && _.__esModule ? _.default : _, k = require("./module-34.js"), I = ()=>k && k.__esModule ? k.default : k, L = require("./module-21.js"), M = ()=>L && L.__esModule ? L.default : L, T = require("./module-24.js"), D = ()=>T && T.__esModule ? T.default : T, F = require("./module-46.js"), E = ()=>F && F.__esModule ? F.default : F, O = require("./module-36.js"), P = ()=>O && O.__esModule ? O.default : O, N = require("./module-4.js"), U = ()=>N && N.__esModule ? N.default : N;
function Q(t) {
    return getComputedStyle(t);
}
function R(t, e) {
    for(var n in e){
        var i = e[n];
        "number" == typeof i && (i += "px");
        t.style[n] = i;
    }
    return t;
}
function H(t) {
    var e = document.createElement("div");
    return e.className = t, e;
}
var j = "undefined" != typeof Element && (Element.prototype.matches || Element.prototype.webkitMatchesSelector || Element.prototype.mozMatchesSelector || Element.prototype.msMatchesSelector);
function z(t, e) {
    if (!j) throw new Error("No element matching method supported");
    return j.call(t, e);
}
function V(t) {
    t.remove ? t.remove() : t.parentNode && t.parentNode.removeChild(t);
}
function G(t, e) {
    return Array.prototype.filter.call(t.children, function(t) {
        return z(t, e);
    });
}
var W = {
    main: "ps",
    rtl: "ps__rtl",
    element: {
        thumb: function(t) {
            return "ps__thumb-" + t;
        },
        rail: function(t) {
            return "ps__rail-" + t;
        },
        consuming: "ps__child--consume"
    },
    state: {
        focus: "ps--focus",
        clicking: "ps--clicking",
        active: function(t) {
            return "ps--active-" + t;
        },
        scrolling: function(t) {
            return "ps--scrolling-" + t;
        }
    }
}, K = {
    x: null,
    y: null
};
function q(t, e) {
    var n = t.element.classList, i = W.state.scrolling(e);
    n.contains(i) ? clearTimeout(K[e]) : n.add(i);
}
function X(t, e) {
    K[e] = setTimeout(function() {
        return t.isAlive && t.element.classList.remove(W.state.scrolling(e));
    }, t.settings.scrollingThreshold);
}
var Y = function(t) {
    this.element = t;
    this.handlers = {};
}, J = {
    isEmpty: {
        configurable: !0
    }
};
Y.prototype.bind = function(t, e) {
    void 0 === this.handlers[t] && (this.handlers[t] = []);
    this.handlers[t].push(e);
    this.element.addEventListener(t, e, !1);
};
Y.prototype.unbind = function(t, e) {
    var n = this;
    this.handlers[t] = this.handlers[t].filter(function(i) {
        return !(!e || i === e) || (n.element.removeEventListener(t, i, !1), !1);
    });
};
Y.prototype.unbindAll = function() {
    for(var t in this.handlers)this.unbind(t);
};
J.isEmpty.get = function() {
    var t = this;
    return Object.keys(this.handlers).every(function(e) {
        return 0 === t.handlers[e].length;
    });
};
Object.defineProperties(Y.prototype, J);
var Z = function() {
    this.eventElements = [];
};
function $(t) {
    if ("function" == typeof window.CustomEvent) return new CustomEvent(t);
    var e = document.createEvent("CustomEvent");
    return e.initCustomEvent(t, !1, !1, void 0), e;
}
function tt(t, e, n, i, r) {
    var a;
    if (void 0 === i && (i = !0), void 0 === r && (r = !1), "top" === e) a = [
        "contentHeight",
        "containerHeight",
        "scrollTop",
        "y",
        "up",
        "down"
    ];
    else {
        if ("left" !== e) throw new Error("A proper axis should be provided");
        a = [
            "contentWidth",
            "containerWidth",
            "scrollLeft",
            "x",
            "left",
            "right"
        ];
    }
    !function(t, e, n, i, r) {
        var a = n[0], o = n[1], s = n[2], l = n[3], c = n[4], u = n[5];
        void 0 === i && (i = !0);
        void 0 === r && (r = !1);
        var A = t.element;
        t.reach[l] = null;
        A[s] < 1 && (t.reach[l] = "start");
        A[s] > t[a] - t[o] - 1 && (t.reach[l] = "end");
        e && (A.dispatchEvent($("ps-scroll-" + l)), e < 0 ? A.dispatchEvent($("ps-scroll-" + c)) : e > 0 && A.dispatchEvent($("ps-scroll-" + u)), i && function(t, e) {
            q(t, e);
            X(t, e);
        }(t, l));
        t.reach[l] && (e || r) && A.dispatchEvent($("ps-" + l + "-reach-" + t.reach[l]));
    }(t, n, a, i, r);
}
function et(t) {
    return parseInt(t, 10) || 0;
}
Z.prototype.eventElement = function(t) {
    var e = this.eventElements.filter(function(e) {
        return e.element === t;
    })[0];
    return e || (e = new Y(t), this.eventElements.push(e)), e;
};
Z.prototype.bind = function(t, e, n) {
    this.eventElement(t).bind(e, n);
};
Z.prototype.unbind = function(t, e, n) {
    var i = this.eventElement(t);
    i.unbind(e, n);
    i.isEmpty && this.eventElements.splice(this.eventElements.indexOf(i), 1);
};
Z.prototype.unbindAll = function() {
    this.eventElements.forEach(function(t) {
        return t.unbindAll();
    });
    this.eventElements = [];
};
Z.prototype.once = function(t, e, n) {
    var i = this.eventElement(t), r = function(t) {
        i.unbind(e, r);
        n(t);
    };
    i.bind(e, r);
};
var nt = {
    isWebKit: "undefined" != typeof document && "WebkitAppearance" in document.documentElement.style,
    supportsTouch: "undefined" != typeof window && ("ontouchstart" in window || "maxTouchPoints" in window.navigator && window.navigator.maxTouchPoints > 0 || window.DocumentTouch && document instanceof window.DocumentTouch),
    supportsIePointer: "undefined" != typeof navigator && navigator.msMaxTouchPoints,
    isChrome: "undefined" != typeof navigator && /Chrome/i.test(navigator && navigator.userAgent)
};
function it(t) {
    var e = t.element, n = Math.floor(e.scrollTop), i = e.getBoundingClientRect();
    t.containerWidth = Math.round(i.width);
    t.containerHeight = Math.round(i.height);
    t.contentWidth = e.scrollWidth;
    t.contentHeight = e.scrollHeight;
    e.contains(t.scrollbarXRail) || (G(e, W.element.rail("x")).forEach(function(t) {
        return V(t);
    }), e.appendChild(t.scrollbarXRail));
    e.contains(t.scrollbarYRail) || (G(e, W.element.rail("y")).forEach(function(t) {
        return V(t);
    }), e.appendChild(t.scrollbarYRail));
    !t.settings.suppressScrollX && t.containerWidth + t.settings.scrollXMarginOffset < t.contentWidth ? (t.scrollbarXActive = !0, t.railXWidth = t.containerWidth - t.railXMarginWidth, t.railXRatio = t.containerWidth / t.railXWidth, t.scrollbarXWidth = rt(t, et(t.railXWidth * t.containerWidth / t.contentWidth)), t.scrollbarXLeft = et((t.negativeScrollAdjustment + e.scrollLeft) * (t.railXWidth - t.scrollbarXWidth) / (t.contentWidth - t.containerWidth))) : t.scrollbarXActive = !1;
    !t.settings.suppressScrollY && t.containerHeight + t.settings.scrollYMarginOffset < t.contentHeight ? (t.scrollbarYActive = !0, t.railYHeight = t.containerHeight - t.railYMarginHeight, t.railYRatio = t.containerHeight / t.railYHeight, t.scrollbarYHeight = rt(t, et(t.railYHeight * t.containerHeight / t.contentHeight)), t.scrollbarYTop = et(n * (t.railYHeight - t.scrollbarYHeight) / (t.contentHeight - t.containerHeight))) : t.scrollbarYActive = !1;
    t.scrollbarXLeft >= t.railXWidth - t.scrollbarXWidth && (t.scrollbarXLeft = t.railXWidth - t.scrollbarXWidth);
    t.scrollbarYTop >= t.railYHeight - t.scrollbarYHeight && (t.scrollbarYTop = t.railYHeight - t.scrollbarYHeight);
    (function(t, e) {
        var n = {
            width: e.railXWidth
        }, i = Math.floor(t.scrollTop);
        e.isRtl ? n.left = e.negativeScrollAdjustment + t.scrollLeft + e.containerWidth - e.contentWidth : n.left = t.scrollLeft;
        e.isScrollbarXUsingBottom ? n.bottom = e.scrollbarXBottom - i : n.top = e.scrollbarXTop + i;
        R(e.scrollbarXRail, n);
        var r = {
            top: i,
            height: e.railYHeight
        };
        e.isScrollbarYUsingRight ? e.isRtl ? r.right = e.contentWidth - (e.negativeScrollAdjustment + t.scrollLeft) - e.scrollbarYRight - e.scrollbarYOuterWidth - 9 : r.right = e.scrollbarYRight - t.scrollLeft : e.isRtl ? r.left = e.negativeScrollAdjustment + t.scrollLeft + 2 * e.containerWidth - e.contentWidth - e.scrollbarYLeft - e.scrollbarYOuterWidth : r.left = e.scrollbarYLeft + t.scrollLeft;
        R(e.scrollbarYRail, r);
        R(e.scrollbarX, {
            left: e.scrollbarXLeft,
            width: e.scrollbarXWidth - e.railBorderXWidth
        });
        R(e.scrollbarY, {
            top: e.scrollbarYTop,
            height: e.scrollbarYHeight - e.railBorderYWidth
        });
    })(e, t);
    t.scrollbarXActive ? e.classList.add(W.state.active("x")) : (e.classList.remove(W.state.active("x")), t.scrollbarXWidth = 0, t.scrollbarXLeft = 0, e.scrollLeft = !0 === t.isRtl ? t.contentWidth : 0);
    t.scrollbarYActive ? e.classList.add(W.state.active("y")) : (e.classList.remove(W.state.active("y")), t.scrollbarYHeight = 0, t.scrollbarYTop = 0, e.scrollTop = 0);
}
function rt(t, e) {
    return t.settings.minScrollbarLength && (e = Math.max(e, t.settings.minScrollbarLength)), t.settings.maxScrollbarLength && (e = Math.min(e, t.settings.maxScrollbarLength)), e;
}
function at(t, e) {
    var n = e[0], i = e[1], r = e[2], a = e[3], o = e[4], s = e[5], l = e[6], c = e[7], u = e[8], A = t.element, h = null, d = null, f = null;
    function p(e) {
        e.touches && e.touches[0] && (e[r] = e.touches[0].pageY);
        A[l] = h + f * (e[r] - d);
        q(t, c);
        it(t);
        e.stopPropagation();
        e.type.startsWith("touch") && e.changedTouches.length > 1 && e.preventDefault();
    }
    function g() {
        X(t, c);
        t[u].classList.remove(W.state.clicking);
        t.event.unbind(t.ownerDocument, "mousemove", p);
    }
    function v(e, o) {
        h = A[l];
        o && e.touches && (e[r] = e.touches[0].pageY);
        d = e[r];
        f = (t[i] - t[n]) / (t[a] - t[s]);
        o ? t.event.bind(t.ownerDocument, "touchmove", p) : (t.event.bind(t.ownerDocument, "mousemove", p), t.event.once(t.ownerDocument, "mouseup", g), e.preventDefault());
        t[u].classList.add(W.state.clicking);
        e.stopPropagation();
    }
    t.event.bind(t[o], "mousedown", function(t) {
        v(t);
    });
    t.event.bind(t[o], "touchstart", function(t) {
        v(t, !0);
    });
}
var ot = {
    "click-rail": function(t) {
        t.element;
        t.event.bind(t.scrollbarY, "mousedown", function(t) {
            return t.stopPropagation();
        });
        t.event.bind(t.scrollbarYRail, "mousedown", function(e) {
            var n = e.pageY - window.pageYOffset - t.scrollbarYRail.getBoundingClientRect().top > t.scrollbarYTop ? 1 : -1;
            t.element.scrollTop += n * t.containerHeight;
            it(t);
            e.stopPropagation();
        });
        t.event.bind(t.scrollbarX, "mousedown", function(t) {
            return t.stopPropagation();
        });
        t.event.bind(t.scrollbarXRail, "mousedown", function(e) {
            var n = e.pageX - window.pageXOffset - t.scrollbarXRail.getBoundingClientRect().left > t.scrollbarXLeft ? 1 : -1;
            t.element.scrollLeft += n * t.containerWidth;
            it(t);
            e.stopPropagation();
        });
    },
    "drag-thumb": function(t) {
        at(t, [
            "containerWidth",
            "contentWidth",
            "pageX",
            "railXWidth",
            "scrollbarX",
            "scrollbarXWidth",
            "scrollLeft",
            "x",
            "scrollbarXRail"
        ]);
        at(t, [
            "containerHeight",
            "contentHeight",
            "pageY",
            "railYHeight",
            "scrollbarY",
            "scrollbarYHeight",
            "scrollTop",
            "y",
            "scrollbarYRail"
        ]);
    },
    keyboard: function(t) {
        var e = t.element;
        t.event.bind(t.ownerDocument, "keydown", function(n) {
            if (!(n.isDefaultPrevented && n.isDefaultPrevented() || n.defaultPrevented) && (z(e, ":hover") || z(t.scrollbarX, ":focus") || z(t.scrollbarY, ":focus"))) {
                var i, r = document.activeElement ? document.activeElement : t.ownerDocument.activeElement;
                if (r) {
                    if ("IFRAME" === r.tagName) r = r.contentDocument.activeElement;
                    else for(; r.shadowRoot;)r = r.shadowRoot.activeElement;
                    if (z(i = r, "input,[contenteditable]") || z(i, "select,[contenteditable]") || z(i, "textarea,[contenteditable]") || z(i, "button,[contenteditable]")) return;
                }
                var a = 0, o = 0;
                switch(n.which){
                    case 37:
                        a = n.metaKey ? -t.contentWidth : n.altKey ? -t.containerWidth : -30;
                        break;
                    case 38:
                        o = n.metaKey ? t.contentHeight : n.altKey ? t.containerHeight : 30;
                        break;
                    case 39:
                        a = n.metaKey ? t.contentWidth : n.altKey ? t.containerWidth : 30;
                        break;
                    case 40:
                        o = n.metaKey ? -t.contentHeight : n.altKey ? -t.containerHeight : -30;
                        break;
                    case 32:
                        o = n.shiftKey ? t.containerHeight : -t.containerHeight;
                        break;
                    case 33:
                        o = t.containerHeight;
                        break;
                    case 34:
                        o = -t.containerHeight;
                        break;
                    case 36:
                        o = t.contentHeight;
                        break;
                    case 35:
                        o = -t.contentHeight;
                        break;
                    default:
                        return;
                }
                t.settings.suppressScrollX && 0 !== a || t.settings.suppressScrollY && 0 !== o || (e.scrollTop -= o, e.scrollLeft += a, it(t), function(n, i) {
                    var r = Math.floor(e.scrollTop);
                    if (0 === n) {
                        if (!t.scrollbarYActive) return !1;
                        if (0 === r && i > 0 || r >= t.contentHeight - t.containerHeight && i < 0) return !t.settings.wheelPropagation;
                    }
                    var a = e.scrollLeft;
                    if (0 === i) {
                        if (!t.scrollbarXActive) return !1;
                        if (0 === a && n < 0 || a >= t.contentWidth - t.containerWidth && n > 0) return !t.settings.wheelPropagation;
                    }
                    return !0;
                }(a, o) && n.preventDefault());
            }
        });
    },
    wheel: function(t) {
        var e = t.element;
        function n(n) {
            var i = function(t) {
                var e = t.deltaX, n = -1 * t.deltaY;
                return void 0 !== e && void 0 !== n || (e = -1 * t.wheelDeltaX / 6, n = t.wheelDeltaY / 6), t.deltaMode && 1 === t.deltaMode && (e *= 10, n *= 10), e != e && n != n && (e = 0, n = t.wheelDelta), t.shiftKey ? [
                    -n,
                    -e
                ] : [
                    e,
                    n
                ];
            }(n), r = i[0], a = i[1];
            if (!function(t, n, i) {
                if (!nt.isWebKit && e.querySelector("select:focus")) return !0;
                if (!e.contains(t)) return !1;
                for(var r = t; r && r !== e;){
                    if (r.classList.contains(W.element.consuming)) return !0;
                    var a = Q(r);
                    if (i && a.overflowY.match(/(scroll|auto)/)) {
                        var o = r.scrollHeight - r.clientHeight;
                        if (o > 0 && (r.scrollTop > 0 && i < 0 || r.scrollTop < o && i > 0)) return !0;
                    }
                    if (n && a.overflowX.match(/(scroll|auto)/)) {
                        var s = r.scrollWidth - r.clientWidth;
                        if (s > 0 && (r.scrollLeft > 0 && n < 0 || r.scrollLeft < s && n > 0)) return !0;
                    }
                    r = r.parentNode;
                }
                return !1;
            }(n.target, r, a)) {
                var o = !1;
                t.settings.useBothWheelAxes ? t.scrollbarYActive && !t.scrollbarXActive ? (a ? e.scrollTop -= a * t.settings.wheelSpeed : e.scrollTop += r * t.settings.wheelSpeed, o = !0) : t.scrollbarXActive && !t.scrollbarYActive && (r ? e.scrollLeft += r * t.settings.wheelSpeed : e.scrollLeft -= a * t.settings.wheelSpeed, o = !0) : (e.scrollTop -= a * t.settings.wheelSpeed, e.scrollLeft += r * t.settings.wheelSpeed);
                it(t);
                o = o || function(n, i) {
                    var r = Math.floor(e.scrollTop), a = 0 === e.scrollTop, o = r + e.offsetHeight === e.scrollHeight, s = 0 === e.scrollLeft, l = e.scrollLeft + e.offsetWidth === e.scrollWidth;
                    return !(Math.abs(i) > Math.abs(n) ? a || o : s || l) || !t.settings.wheelPropagation;
                }(r, a);
                o && !n.ctrlKey && (n.stopPropagation(), n.preventDefault());
            }
        }
        void 0 !== window.onwheel ? t.event.bind(e, "wheel", n) : void 0 !== window.onmousewheel && t.event.bind(e, "mousewheel", n);
    },
    touch: function(t) {
        if (nt.supportsTouch || nt.supportsIePointer) {
            var e = t.element, n = {}, i = 0, r = {}, a = null;
            nt.supportsTouch ? (t.event.bind(e, "touchstart", c), t.event.bind(e, "touchmove", u), t.event.bind(e, "touchend", A)) : nt.supportsIePointer && (window.PointerEvent ? (t.event.bind(e, "pointerdown", c), t.event.bind(e, "pointermove", u), t.event.bind(e, "pointerup", A)) : window.MSPointerEvent && (t.event.bind(e, "MSPointerDown", c), t.event.bind(e, "MSPointerMove", u), t.event.bind(e, "MSPointerUp", A)));
        }
        function o(n, i) {
            e.scrollTop -= i;
            e.scrollLeft -= n;
            it(t);
        }
        function s(t) {
            return t.targetTouches ? t.targetTouches[0] : t;
        }
        function l(t) {
            return (!t.pointerType || "pen" !== t.pointerType || 0 !== t.buttons) && (!(!t.targetTouches || 1 !== t.targetTouches.length) || !(!t.pointerType || "mouse" === t.pointerType || t.pointerType === t.MSPOINTER_TYPE_MOUSE));
        }
        function c(t) {
            if (l(t)) {
                var e = s(t);
                n.pageX = e.pageX;
                n.pageY = e.pageY;
                i = (new Date).getTime();
                null !== a && clearInterval(a);
            }
        }
        function u(a) {
            if (l(a)) {
                var c = s(a), u = {
                    pageX: c.pageX,
                    pageY: c.pageY
                }, A = u.pageX - n.pageX, h = u.pageY - n.pageY;
                if (function(t, n, i) {
                    if (!e.contains(t)) return !1;
                    for(var r = t; r && r !== e;){
                        if (r.classList.contains(W.element.consuming)) return !0;
                        var a = Q(r);
                        if (i && a.overflowY.match(/(scroll|auto)/)) {
                            var o = r.scrollHeight - r.clientHeight;
                            if (o > 0 && (r.scrollTop > 0 && i < 0 || r.scrollTop < o && i > 0)) return !0;
                        }
                        if (n && a.overflowX.match(/(scroll|auto)/)) {
                            var s = r.scrollWidth - r.clientWidth;
                            if (s > 0 && (r.scrollLeft > 0 && n < 0 || r.scrollLeft < s && n > 0)) return !0;
                        }
                        r = r.parentNode;
                    }
                    return !1;
                }(a.target, A, h)) return;
                o(A, h);
                n = u;
                var d = (new Date).getTime(), f = d - i;
                f > 0 && (r.x = A / f, r.y = h / f, i = d);
                (function(n, i) {
                    var r = Math.floor(e.scrollTop), a = e.scrollLeft, o = Math.abs(n), s = Math.abs(i);
                    if (s > o) {
                        if (i < 0 && r === t.contentHeight - t.containerHeight || i > 0 && 0 === r) return 0 === window.scrollY && i > 0 && nt.isChrome;
                    } else if (o > s && (n < 0 && a === t.contentWidth - t.containerWidth || n > 0 && 0 === a)) return !0;
                    return !0;
                })(A, h) && a.preventDefault();
            }
        }
        function A() {
            t.settings.swipeEasing && (clearInterval(a), a = setInterval(function() {
                t.isInitialized ? clearInterval(a) : r.x || r.y ? Math.abs(r.x) < .01 && Math.abs(r.y) < .01 ? clearInterval(a) : t.element ? (o(30 * r.x, 30 * r.y), r.x *= .8, r.y *= .8) : clearInterval(a) : clearInterval(a);
            }, 10));
        }
    }
}, st = function(t, e) {
    var n = this;
    if (void 0 === e && (e = {}), "string" == typeof t && (t = document.querySelector(t)), !t || !t.nodeName) throw new Error("no element is specified to initialize PerfectScrollbar");
    for(var i in this.element = t, t.classList.add(W.main), this.settings = {
        handlers: [
            "click-rail",
            "drag-thumb",
            "keyboard",
            "wheel",
            "touch"
        ],
        maxScrollbarLength: null,
        minScrollbarLength: null,
        scrollingThreshold: 1e3,
        scrollXMarginOffset: 0,
        scrollYMarginOffset: 0,
        suppressScrollX: !1,
        suppressScrollY: !1,
        swipeEasing: !0,
        useBothWheelAxes: !1,
        wheelPropagation: !0,
        wheelSpeed: 1
    }, e)this.settings[i] = e[i];
    this.containerWidth = null;
    this.containerHeight = null;
    this.contentWidth = null;
    this.contentHeight = null;
    var r, a, o = function() {
        return t.classList.add(W.state.focus);
    }, s = function() {
        return t.classList.remove(W.state.focus);
    };
    this.isRtl = "rtl" === Q(t).direction;
    !0 === this.isRtl && t.classList.add(W.rtl);
    this.isNegativeScroll = (a = t.scrollLeft, t.scrollLeft = -1, r = t.scrollLeft < 0, t.scrollLeft = a, r);
    this.negativeScrollAdjustment = this.isNegativeScroll ? t.scrollWidth - t.clientWidth : 0;
    this.event = new Z;
    this.ownerDocument = t.ownerDocument || document;
    this.scrollbarXRail = H(W.element.rail("x"));
    t.appendChild(this.scrollbarXRail);
    this.scrollbarX = H(W.element.thumb("x"));
    this.scrollbarXRail.appendChild(this.scrollbarX);
    this.scrollbarX.setAttribute("tabindex", 0);
    this.event.bind(this.scrollbarX, "focus", o);
    this.event.bind(this.scrollbarX, "blur", s);
    this.scrollbarXActive = null;
    this.scrollbarXWidth = null;
    this.scrollbarXLeft = null;
    var l = Q(this.scrollbarXRail);
    this.scrollbarXBottom = parseInt(l.bottom, 10);
    isNaN(this.scrollbarXBottom) ? (this.isScrollbarXUsingBottom = !1, this.scrollbarXTop = et(l.top)) : this.isScrollbarXUsingBottom = !0;
    this.railBorderXWidth = et(l.borderLeftWidth) + et(l.borderRightWidth);
    R(this.scrollbarXRail, {
        display: "block"
    });
    this.railXMarginWidth = et(l.marginLeft) + et(l.marginRight);
    R(this.scrollbarXRail, {
        display: ""
    });
    this.railXWidth = null;
    this.railXRatio = null;
    this.scrollbarYRail = H(W.element.rail("y"));
    t.appendChild(this.scrollbarYRail);
    this.scrollbarY = H(W.element.thumb("y"));
    this.scrollbarYRail.appendChild(this.scrollbarY);
    this.scrollbarY.setAttribute("tabindex", 0);
    this.event.bind(this.scrollbarY, "focus", o);
    this.event.bind(this.scrollbarY, "blur", s);
    this.scrollbarYActive = null;
    this.scrollbarYHeight = null;
    this.scrollbarYTop = null;
    var c = Q(this.scrollbarYRail);
    this.scrollbarYRight = parseInt(c.right, 10);
    isNaN(this.scrollbarYRight) ? (this.isScrollbarYUsingRight = !1, this.scrollbarYLeft = et(c.left)) : this.isScrollbarYUsingRight = !0;
    this.scrollbarYOuterWidth = this.isRtl ? function(t) {
        var e = Q(t);
        return et(e.width) + et(e.paddingLeft) + et(e.paddingRight) + et(e.borderLeftWidth) + et(e.borderRightWidth);
    }(this.scrollbarY) : null;
    this.railBorderYWidth = et(c.borderTopWidth) + et(c.borderBottomWidth);
    R(this.scrollbarYRail, {
        display: "block"
    });
    this.railYMarginHeight = et(c.marginTop) + et(c.marginBottom);
    R(this.scrollbarYRail, {
        display: ""
    });
    this.railYHeight = null;
    this.railYRatio = null;
    this.reach = {
        x: t.scrollLeft <= 0 ? "start" : t.scrollLeft >= this.contentWidth - this.containerWidth ? "end" : null,
        y: t.scrollTop <= 0 ? "start" : t.scrollTop >= this.contentHeight - this.containerHeight ? "end" : null
    };
    this.isAlive = !0;
    this.settings.handlers.forEach(function(t) {
        return ot[t](n);
    });
    this.lastScrollTop = Math.floor(t.scrollTop);
    this.lastScrollLeft = t.scrollLeft;
    this.event.bind(this.element, "scroll", function(t) {
        return n.onScroll(t);
    });
    it(this);
};
st.prototype.update = function() {
    this.isAlive && (this.negativeScrollAdjustment = this.isNegativeScroll ? this.element.scrollWidth - this.element.clientWidth : 0, R(this.scrollbarXRail, {
        display: "block"
    }), R(this.scrollbarYRail, {
        display: "block"
    }), this.railXMarginWidth = et(Q(this.scrollbarXRail).marginLeft) + et(Q(this.scrollbarXRail).marginRight), this.railYMarginHeight = et(Q(this.scrollbarYRail).marginTop) + et(Q(this.scrollbarYRail).marginBottom), R(this.scrollbarXRail, {
        display: "none"
    }), R(this.scrollbarYRail, {
        display: "none"
    }), it(this), tt(this, "top", 0, !1, !0), tt(this, "left", 0, !1, !0), R(this.scrollbarXRail, {
        display: ""
    }), R(this.scrollbarYRail, {
        display: ""
    }));
};
st.prototype.onScroll = function(t) {
    this.isAlive && (it(this), tt(this, "top", this.element.scrollTop - this.lastScrollTop), tt(this, "left", this.element.scrollLeft - this.lastScrollLeft), this.lastScrollTop = Math.floor(this.element.scrollTop), this.lastScrollLeft = this.element.scrollLeft);
};
st.prototype.destroy = function() {
    this.isAlive && (this.event.unbindAll(), V(this.scrollbarX), V(this.scrollbarY), V(this.scrollbarXRail), V(this.scrollbarYRail), this.removePsClasses(), this.element = null, this.scrollbarX = null, this.scrollbarY = null, this.scrollbarXRail = null, this.scrollbarYRail = null, this.isAlive = !1);
};
st.prototype.removePsClasses = function() {
    this.element.className = this.element.className.split(" ").filter(function(t) {
        return !t.match(/^ps([-_].+|)$/);
    }).join(" ");
};
var lt = st, ct = (require("./module-1331.js"), require("./module-97.js")), ut = require("./module-58.js");
function At(t, e) {
    var n = r()(t);
    if (o()) {
        var i = o()(t);
        e && (i = S()(i).call(i, function(e) {
            return l()(t, e).enumerable;
        }));
        n.push.apply(n, i);
    }
    return n;
}
function ht(t) {
    for(var e = 1; e < arguments.length; e++){
        var n, i, r = null != arguments[e] ? arguments[e] : {};
        e % 2 ? C()(n = At(Object(r), !0)).call(n, function(e) {
            m()(t, e, r[e]);
        }) : u() ? h()(t, u()(r)) : C()(i = At(Object(r))).call(i, function(e) {
            f()(t, e, l()(r, e));
        });
    }
    return t;
}
var dt, ft, pt = require("./module-1332.js"), gt = (dt = pt, w()(ft = x()(dt).call(dt)).call(ft, dt)), vt = {};
C()(gt).call(gt, function(t) {
    var e = t.default.name;
    vt[e] = t.default;
});
var mt = null, yt = {
    name: "AttrPanel",
    data: function() {
        var t;
        return {
            loading: !1,
            attrConfig: S()(t = Object(ct.a)()).call(t, function(t) {
                return "ChooseComponent" === t.componentName;
            }),
            configData: Object(ct.b)()
        };
    },
    created: function() {
        var t = this;
        ut.a.on("setConfigData", function(e) {
            t.loading = !0;
            t.$nextTick(function() {
                if (e) {
                    var n;
                    t.configData = e;
                    var i = I()(n = Object(ct.d)()).call(n, function(t) {
                        return t.value === e.componentFlag;
                    });
                    t.attrConfig = i.attrConfig;
                } else {
                    var r;
                    t.configData = Object(ct.b)();
                    t.attrConfig = S()(r = Object(ct.a)()).call(r, function(t) {
                        return "ChooseComponent" === t.componentName;
                    });
                }
                t.loading = !1;
                M()(function() {
                    var t;
                    null === (t = mt) || void 0 === t || t.update();
                }, 0);
            });
        });
        ut.a.on("toggleComponent", function(e) {
            if (e) {
                var n, i;
                i = t.configData.componentFlag ? t.configData.field : t.createField();
                var r = I()(n = Object(ct.d)()).call(n, function(t) {
                    return t.value === e;
                });
                t.configData = ht(ht(ht({}, ct.c), r.dataConfig), {}, {
                    componentFlag: e,
                    component: r.tag,
                    field: i
                });
                t.attrConfig = r.attrConfig;
            }
        });
    },
    watch: {
        configData: {
            deep: !0,
            handler: function(t) {
                if (!1 === t.required && (t.label || t.labelText) && (t.label = "", t.labelText = "", D()(t.requiredRelevanceCell))) {
                    var e = g()(t.requiredRelevanceCell, 2), n = e[0], i = e[1], r = xs.data.getCell(n, i);
                    r && delete r.fillFormLabel;
                    delete t.requiredRelevanceCell;
                }
                ut.a.emit("onConfigDataChange", t);
                console.log("数据变动了,:", t);
            }
        }
    },
    mounted: function() {
        mt = new lt("#panel-wrap");
    },
    methods: {
        filter: function(t) {
            return "Label" !== t.componentName || 0 != this.configData.required;
        },
        filterBindDb: function(t) {
            var e;
            if (null === (e = vm.submitTables) || void 0 === e || !e.length) {
                var n, i, r = E()(n = t.attrConfig).call(n, function(t) {
                    return "BindDb" === t.componentName;
                });
                if (-1 != r) P()(i = t.attrConfig).call(i, r, 1), delete this.configData.dbFieldBind;
            }
        },
        getComponentByName: function(t) {
            return vt[t];
        },
        getComponentProps: function(t) {
            var e;
            return null !== (e = t.componentProps) && void 0 !== e ? e : {};
        },
        createField: function() {
            var t;
            return U()(t = "key_".concat(+new Date, "_")).call(t, Math.random().toString().substr(-6));
        }
    }
}, wt = (require("./module-1349.js"), require("./module-1350.js"), require("./module-20.js")), bt = Object(wt.a)(yt, function() {
    var t = this, e = t.$createElement, n = t._self._c || e;
    return n("div", {
        ref: "panelWrapRef",
        staticClass: "panel-wrap",
        attrs: {
            id: "panel-wrap"
        }
    }, [
        t.loading ? n("div", {
            staticClass: "loading"
        }) : n("ul", {
            class: {
                emptyComponent: "" == t.configData.componentFlag
            }
        }, [
            t._l(t.attrConfig, function(e, i) {
                return [
                    t.filter(e) ? n("li", {
                        key: e.componentName,
                        class: e.componentName
                    }, [
                        n("p", {
                            staticClass: "title"
                        }, [
                            t._v(t._s(e.title))
                        ]),
                        t._v(" "),
                        n(t.getComponentByName(e.componentName), t._b({
                            tag: "component",
                            attrs: {
                                configData: t.configData,
                                disabled: !t.configData.componentFlag
                            },
                            on: {
                                toggleComponent: t.handleToggleComponent
                            }
                        }, "component", t.getComponentProps(e), !1))
                    ], 1) : t._e(),
                    t._v(" "),
                    "" == t.configData.componentFlag ? n("div", {
                        staticClass: "emptyArea"
                    }, [
                        n("SvgIcon", {
                            attrs: {
                                name: "empty",
                                className: "emptyIcon"
                            }
                        }),
                        t._v(" "),
                        n("span", [
                            t._v("无组件属性~")
                        ])
                    ], 1) : t._e()
                ];
            })
        ], 2)
    ]);
}, [], !1, null, "015ccc92", null);
exports.a = bt.exports;
