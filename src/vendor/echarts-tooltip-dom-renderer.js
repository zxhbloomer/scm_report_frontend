import * as i from './zrender-util.js';
import * as r from './zrender-color-util.js';
import * as a from './zrender-event-dispatcher.js';
import * as o from './zrender-viewport-coordinate-transform.js';
import s from './zrender-env.js';
import * as l from './echarts-format.js';
var c = i.each, u = l.toCamelCase, A = [
    "",
    "-webkit-",
    "-moz-",
    "-o-"
];
function h(t) {
    var e, n, a, o = [], h = t.get("transitionDuration"), d = t.get("backgroundColor"), f = t.getModel("textStyle"), p = t.get("padding");
    return h && o.push((a = "left " + (e = h) + "s " + (n = "cubic-bezier(0.23, 1, 0.32, 1)") + ",top " + e + "s " + n, i.map(A, function(t) {
        return t + "transition:" + a;
    }).join(";"))), d && (s.canvasSupported ? o.push("background-Color:" + d) : (o.push("background-Color:#" + r.toHex(d)), o.push("filter:alpha(opacity=70)"))), c([
        "width",
        "color",
        "radius"
    ], function(e) {
        var n = "border-" + e, i = u(n), r = t.get(i);
        null != r && o.push(n + ":" + r + ("color" === e ? "" : "px"));
    }), o.push(function(t) {
        var e = [], n = t.get("fontSize"), i = t.getTextColor();
        i && e.push("color:" + i);
        e.push("font:" + t.getFont());
        var r = t.get("lineHeight");
        null == r && (r = Math.round(3 * n / 2));
        n && e.push("line-height:" + r + "px");
        var a = t.get("textShadowColor"), o = t.get("textShadowBlur") || 0, s = t.get("textShadowOffsetX") || 0, l = t.get("textShadowOffsetY") || 0;
        return o && e.push("text-shadow:" + s + "px " + l + "px " + o + "px " + a), c([
            "decoration",
            "align"
        ], function(n) {
            var i = t.get(n);
            i && e.push("text-" + n + ":" + i);
        }), e.join(";");
    }(f)), null != p && o.push("padding:" + l.normalizeCssArray(p).join("px ") + "px"), o.join(";") + ";";
}
function d(t, e, n, i, r) {
    var a = e && e.painter;
    if (n) {
        var s = a && a.getViewportRoot();
        s && o.transformLocalCoord(t, s, document.body, i, r);
    } else {
        t[0] = i;
        t[1] = r;
        var l = a && a.getViewportRootOffset();
        l && (t[0] += l.offsetLeft, t[1] += l.offsetTop);
    }
    t[2] = t[0] / e.getWidth();
    t[3] = t[1] / e.getHeight();
}
function f(t, e, n) {
    if (s.wxa) return null;
    var i = document.createElement("div");
    i.domBelongToZr = !0;
    this.el = i;
    var r = this._zr = e.getZr(), o = this._appendToBody = n && n.appendToBody;
    this._styleCoord = [
        0,
        0,
        0,
        0
    ];
    d(this._styleCoord, r, o, e.getWidth() / 2, e.getHeight() / 2);
    o ? document.body.appendChild(i) : t.appendChild(i);
    this._container = t;
    this._show = !1;
    this._hideTimeout;
    var l = this;
    i.onmouseenter = function() {
        l._enterable && (clearTimeout(l._hideTimeout), l._show = !0);
        l._inContent = !0;
    };
    i.onmousemove = function(t) {
        if (t = t || window.event, !l._enterable) {
            var e = r.handler, n = r.painter.getViewportRoot();
            a.normalizeEvent(n, t, !0);
            e.dispatch("mousemove", t);
        }
    };
    i.onmouseleave = function() {
        l._enterable && l._show && l.hideLater(l._hideDelay);
        l._inContent = !1;
    };
}
f.prototype = {
    constructor: f,
    _enterable: !0,
    update: function(t) {
        var e = this._container, n = e.currentStyle || document.defaultView.getComputedStyle(e), i = e.style;
        "absolute" !== i.position && "absolute" !== n.position && (i.position = "relative");
        t.get("alwaysShowContent") && this._moveTooltipIfResized();
    },
    _moveTooltipIfResized: function() {
        var t = this._styleCoord[2], e = this._styleCoord[3], n = t * this._zr.getWidth(), i = e * this._zr.getHeight();
        this.moveTo(n, i);
    },
    show: function(t) {
        clearTimeout(this._hideTimeout);
        var e = this.el, n = this._styleCoord;
        e.style.cssText = "position:absolute;display:block;border-style:solid;white-space:nowrap;z-index:9999999;" + h(t) + ";left:" + n[0] + "px;top:" + n[1] + "px;" + (t.get("extraCssText") || "");
        e.style.display = e.innerHTML ? "block" : "none";
        e.style.pointerEvents = this._enterable ? "auto" : "none";
        this._show = !0;
    },
    setContent: function(t) {
        this.el.innerHTML = null == t ? "" : t;
    },
    setEnterable: function(t) {
        this._enterable = t;
    },
    getSize: function() {
        var t = this.el;
        return [
            t.clientWidth,
            t.clientHeight
        ];
    },
    moveTo: function(t, e) {
        var n = this._styleCoord;
        d(n, this._zr, this._appendToBody, t, e);
        var i = this.el.style;
        i.left = n[0] + "px";
        i.top = n[1] + "px";
    },
    hide: function() {
        this.el.style.display = "none";
        this._show = !1;
    },
    hideLater: function(t) {
        !this._show || this._inContent && this._enterable || (t ? (this._hideDelay = t, this._show = !1, this._hideTimeout = setTimeout(i.bind(this.hide, this), t)) : this.hide());
    },
    isShow: function() {
        return this._show;
    },
    dispose: function() {
        this.el.parentNode.removeChild(this.el);
    },
    getOuterSize: function() {
        var t = this.el.clientWidth, e = this.el.clientHeight;
        if (document.defaultView && document.defaultView.getComputedStyle) {
            var n = document.defaultView.getComputedStyle(this.el);
            n && (t += parseInt(n.borderLeftWidth, 10) + parseInt(n.borderRightWidth, 10), e += parseInt(n.borderTopWidth, 10) + parseInt(n.borderBottomWidth, 10));
        }
        return {
            width: t,
            height: e
        };
    }
};
var p = f;
export default p;