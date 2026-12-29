import * as util from "./zrender-util.js";
import Style from "./zrender-path-style.js";
import Element from "./zrender-element.js";
import RectTextMixin from "./zrender-rect-text-mixin.js";
var i = util, r = Style, a = Element, o = RectTextMixin;
function s(t) {
    for(var e in t = t || {}, a.call(this, t), t)t.hasOwnProperty(e) && "style" !== e && (this[e] = t[e]);
    this.style = new r(t.style, this);
    this._rect = null;
    this.__clipPaths = null;
}
s.prototype = {
    constructor: s,
    type: "displayable",
    __dirty: !0,
    invisible: !1,
    z: 0,
    z2: 0,
    zlevel: 0,
    draggable: !1,
    dragging: !1,
    silent: !1,
    culling: !1,
    cursor: "pointer",
    rectHover: !1,
    progressive: !1,
    incremental: !1,
    globalScaleRatio: 1,
    beforeBrush: function(t) {},
    afterBrush: function(t) {},
    brush: function(t, e) {},
    getBoundingRect: function() {},
    contain: function(t, e) {
        return this.rectContain(t, e);
    },
    traverse: function(t, e) {
        t.call(e, this);
    },
    rectContain: function(t, e) {
        var n = this.transformCoordToLocal(t, e);
        return this.getBoundingRect().contain(n[0], n[1]);
    },
    dirty: function() {
        this.__dirty = this.__dirtyText = !0;
        this._rect = null;
        this.__zr && this.__zr.refresh();
    },
    animateStyle: function(t) {
        return this.animate("style", t);
    },
    attrKV: function(t, e) {
        "style" !== t ? a.prototype.attrKV.call(this, t, e) : this.style.set(e);
    },
    setStyle: function(t, e) {
        return this.style.set(t, e), this.dirty(!1), this;
    },
    useStyle: function(t) {
        return this.style = new r(t, this), this.dirty(!1), this;
    },
    calculateTextPosition: null
};
i.inherits(s, a);
i.mixin(s, o);
var l = s;
export default l;
