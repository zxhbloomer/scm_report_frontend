import * as i from "./zrender-util.js";
import { devicePixelRatio as r } from "./zrender-runtime-config.js";
import a from "./zrender-path-style.js";
import o from "./zrender-pattern.js";
function s() {
    return !1;
}
function l(t, e, n) {
    var r = i.createCanvas(), a = e.getWidth(), o = e.getHeight(), s = r.style;
    return s && (s.position = "absolute", s.left = 0, s.top = 0, s.width = a + "px", s.height = o + "px", r.setAttribute("data-zr-dom-id", t)), r.width = a * n, r.height = o * n, r;
}
var c = function(t, e, n) {
    var a;
    n = n || r;
    "string" == typeof t ? a = l(t, e, n) : i.isObject(t) && (t = (a = t).id);
    this.id = t;
    this.dom = a;
    var o = a.style;
    o && (a.onselectstart = s, o["-webkit-user-select"] = "none", o["user-select"] = "none", o["-webkit-touch-callout"] = "none", o["-webkit-tap-highlight-color"] = "rgba(0,0,0,0)", o.padding = 0, o.margin = 0, o["border-width"] = 0);
    this.domBack = null;
    this.ctxBack = null;
    this.painter = e;
    this.config = null;
    this.clearColor = 0;
    this.motionBlur = !1;
    this.lastFrameAlpha = .7;
    this.dpr = n;
};
c.prototype = {
    constructor: c,
    __dirty: !0,
    __used: !1,
    __drawIndex: 0,
    __startIndex: 0,
    __endIndex: 0,
    incremental: !1,
    getElementCount: function() {
        return this.__endIndex - this.__startIndex;
    },
    initContext: function() {
        this.ctx = this.dom.getContext("2d");
        this.ctx.dpr = this.dpr;
    },
    createBackBuffer: function() {
        var t = this.dpr;
        this.domBack = l("back-" + this.id, this.painter, t);
        this.ctxBack = this.domBack.getContext("2d");
        1 !== t && this.ctxBack.scale(t, t);
    },
    resize: function(t, e) {
        var n = this.dpr, i = this.dom, r = i.style, a = this.domBack;
        r && (r.width = t + "px", r.height = e + "px");
        i.width = t * n;
        i.height = e * n;
        a && (a.width = t * n, a.height = e * n, 1 !== n && this.ctxBack.scale(n, n));
    },
    clear: function(t, e) {
        var n, i = this.dom, r = this.ctx, s = i.width, l = i.height, c = (e = e || this.clearColor, this.motionBlur && !t), u = this.lastFrameAlpha, A = this.dpr;
        (c && (this.domBack || this.createBackBuffer(), this.ctxBack.globalCompositeOperation = "copy", this.ctxBack.drawImage(i, 0, 0, s / A, l / A)), r.clearRect(0, 0, s, l), e && "transparent" !== e) && (e.colorStops ? (n = e.__canvasGradient || a.getGradient(r, e, {
            x: 0,
            y: 0,
            width: s,
            height: l
        }), e.__canvasGradient = n) : e.image && (n = o.prototype.getCanvasPattern.call(e, r)), r.save(), r.fillStyle = n || e, r.fillRect(0, 0, s, l), r.restore());
        if (c) {
            var h = this.domBack;
            r.save();
            r.globalAlpha = u;
            r.drawImage(h, 0, 0, s, l);
            r.restore();
        }
    }
};
var u = c;
export default u;
