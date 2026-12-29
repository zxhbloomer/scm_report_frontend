import guid from "./zrender-guid-generator.js";
import Eventful from "./zrender-eventful.js";
import Transformable from "./zrender-transformable.js";
import AnimationState from "./zrender-animation-state.js";
import * as util from "./zrender-util.js";
var i = guid, r = Eventful, a = Transformable, o = AnimationState, s = util, l = function(t) {
    a.call(this, t);
    r.call(this, t);
    o.call(this, t);
    this.id = t.id || i();
};
l.prototype = {
    type: "element",
    name: "",
    __zr: null,
    ignore: !1,
    clipPath: null,
    isGroup: !1,
    drift: function(t, e) {
        switch(this.draggable){
            case "horizontal":
                e = 0;
                break;
            case "vertical":
                t = 0;
        }
        var n = this.transform;
        n || (n = this.transform = [
            1,
            0,
            0,
            1,
            0,
            0
        ]);
        n[4] += t;
        n[5] += e;
        this.decomposeTransform();
        this.dirty(!1);
    },
    beforeUpdate: function() {},
    afterUpdate: function() {},
    update: function() {
        this.updateTransform();
    },
    traverse: function(t, e) {},
    attrKV: function(t, e) {
        if ("position" === t || "scale" === t || "origin" === t) {
            if (e) {
                var n = this[t];
                n || (n = this[t] = []);
                n[0] = e[0];
                n[1] = e[1];
            }
        } else this[t] = e;
    },
    hide: function() {
        this.ignore = !0;
        this.__zr && this.__zr.refresh();
    },
    show: function() {
        this.ignore = !1;
        this.__zr && this.__zr.refresh();
    },
    attr: function(t, e) {
        if ("string" == typeof t) this.attrKV(t, e);
        else if (s.isObject(t)) for(var n in t)t.hasOwnProperty(n) && this.attrKV(n, t[n]);
        return this.dirty(!1), this;
    },
    setClipPath: function(t) {
        var e = this.__zr;
        e && t.addSelfToZr(e);
        this.clipPath && this.clipPath !== t && this.removeClipPath();
        this.clipPath = t;
        t.__zr = e;
        t.__clipTarget = this;
        this.dirty(!1);
    },
    removeClipPath: function() {
        var t = this.clipPath;
        t && (t.__zr && t.removeSelfFromZr(t.__zr), t.__zr = null, t.__clipTarget = null, this.clipPath = null, this.dirty(!1));
    },
    addSelfToZr: function(t) {
        this.__zr = t;
        var e = this.animators;
        if (e) for(var n = 0; n < e.length; n++)t.animation.addAnimator(e[n]);
        this.clipPath && this.clipPath.addSelfToZr(t);
    },
    removeSelfFromZr: function(t) {
        this.__zr = null;
        var e = this.animators;
        if (e) for(var n = 0; n < e.length; n++)t.animation.removeAnimator(e[n]);
        this.clipPath && this.clipPath.removeSelfFromZr(t);
    }
};
s.mixin(l, o);
s.mixin(l, a);
s.mixin(l, r);
var c = l;
export default c;
