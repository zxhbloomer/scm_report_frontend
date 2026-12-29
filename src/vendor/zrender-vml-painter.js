import i from './zrender-debug-logger.js';
import * as r from './zrender-vml-support.js';
import { each as a } from './zrender-util.js';

// Legacy VML painter retaining the original layer and viewport contract.
function o(t) {
    return parseInt(t, 10);
}
function s(t, e) {
    r.initVML();
    this.root = t;
    this.storage = e;
    var n = document.createElement("div"), i = document.createElement("div");
    n.style.cssText = "display:inline-block;overflow:hidden;position:relative;width:300px;height:150px;";
    i.style.cssText = "position:absolute;left:0;top:0;";
    t.appendChild(n);
    this._vmlRoot = i;
    this._vmlViewport = n;
    this.resize();
    var a = e.delFromStorage, o = e.addToStorage;
    e.delFromStorage = function(t) {
        a.call(e, t);
        t && t.onRemove && t.onRemove(i);
    };
    e.addToStorage = function(t) {
        t.onAdd && t.onAdd(i);
        o.call(e, t);
    };
    this._firstPaint = !0;
}
s.prototype = {
    constructor: s,
    getType: function() {
        return "vml";
    },
    getViewportRoot: function() {
        return this._vmlViewport;
    },
    getViewportRootOffset: function() {
        var t = this.getViewportRoot();
        if (t) return {
            offsetLeft: t.offsetLeft || 0,
            offsetTop: t.offsetTop || 0
        };
    },
    refresh: function() {
        var t = this.storage.getDisplayList(!0, !0);
        this._paintList(t);
    },
    _paintList: function(t) {
        for(var e = this._vmlRoot, n = 0; n < t.length; n++){
            var i = t[n];
            i.invisible || i.ignore ? (i.__alreadyNotVisible || i.onRemove(e), i.__alreadyNotVisible = !0) : (i.__alreadyNotVisible && i.onAdd(e), i.__alreadyNotVisible = !1, i.__dirty && (i.beforeBrush && i.beforeBrush(), (i.brushVML || i.brush).call(i, e), i.afterBrush && i.afterBrush()));
            i.__dirty = !1;
        }
        this._firstPaint && (this._vmlViewport.appendChild(e), this._firstPaint = !1);
    },
    resize: function(t, e) {
        t = null == t ? this._getWidth() : t;
        e = null == e ? this._getHeight() : e;
        if (this._width !== t || this._height !== e) {
            this._width = t;
            this._height = e;
            var n = this._vmlViewport.style;
            n.width = t + "px";
            n.height = e + "px";
        }
    },
    dispose: function() {
        this.root.innerHTML = "";
        this._vmlRoot = this._vmlViewport = this.storage = null;
    },
    getWidth: function() {
        return this._width;
    },
    getHeight: function() {
        return this._height;
    },
    clear: function() {
        this._vmlViewport && this.root.removeChild(this._vmlViewport);
    },
    _getWidth: function() {
        var t = this.root, e = t.currentStyle;
        return (t.clientWidth || o(e.width)) - o(e.paddingLeft) - o(e.paddingRight) | 0;
    },
    _getHeight: function() {
        var t = this.root, e = t.currentStyle;
        return (t.clientHeight || o(e.height)) - o(e.paddingTop) - o(e.paddingBottom) | 0;
    }
};
a([
    "getLayer",
    "insertLayer",
    "eachLayer",
    "eachBuiltinLayer",
    "eachOtherLayer",
    "getLayers",
    "modLayer",
    "delLayer",
    "clearLayer",
    "toDataURL",
    "pathToImage"
], function(t) {
    var e;
    s.prototype[t] = (e = t, function() {
        i('In IE8.0 VML mode painter not support method "' + e + '"');
    });
});
var l = s;
export default l;
