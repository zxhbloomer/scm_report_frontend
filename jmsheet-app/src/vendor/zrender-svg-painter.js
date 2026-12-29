import * as __m382 from './zrender-create-svg-element.js';
import * as __m3 from './zrender-util.js';
import __m232 from './zrender-debug-logger.js';
import __m72 from './zrender-path.js';
import __m196 from './zrender-image.js';
import __m173 from './zrender-text.js';
import __m1296 from './zrender-svg-element-diff.js';
import __m1297 from './zrender-svg-gradient-defs.js';
import __m1298 from './zrender-svg-clip-path-defs.js';
import __m1299 from './zrender-svg-filter-defs.js';
import * as __m381 from './zrender-svg-displayables.js';

// Native SVG painter: viewport, definitions managers, layer refresh and painting.
var i = __m382.createElement, r = __m3, a = __m232, o = __m72, s = __m196, l = __m173, c = __m1296, u = __m1297, A = __m1298, h = __m1299, d = __m381, f = d.path, p = d.image, g = d.text;
function v(t) {
    return parseInt(t, 10);
}
function m(t, e) {
    return e && t && e.parentNode !== t;
}
function y(t, e, n) {
    if (m(t, e) && n) {
        var i = n.nextSibling;
        i ? t.insertBefore(e, i) : t.appendChild(e);
    }
}
function w(t, e) {
    if (m(t, e)) {
        var n = t.firstChild;
        n ? t.insertBefore(e, n) : t.appendChild(e);
    }
}
function b(t, e) {
    e && t && e.parentNode === t && t.removeChild(e);
}
function x(t) {
    return t.__textSvgEl;
}
function B(t) {
    return t.__svgEl;
}
var C = function(t, e, n, a) {
    this.root = t;
    this.storage = e;
    this._opts = n = r.extend({}, n || {});
    var o = i("svg");
    o.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    o.setAttribute("version", "1.1");
    o.setAttribute("baseProfile", "full");
    o.style.cssText = "user-select:none;position:absolute;left:0;top:0;";
    var s = i("g");
    o.appendChild(s);
    var l = i("g");
    o.appendChild(l);
    this.gradientManager = new u(a, l);
    this.clipPathManager = new A(a, l);
    this.shadowManager = new h(a, l);
    var c = document.createElement("div");
    c.style.cssText = "overflow:hidden;position:relative";
    this._svgDom = o;
    this._svgRoot = l;
    this._backgroundRoot = s;
    this._viewport = c;
    t.appendChild(c);
    c.appendChild(o);
    this.resize(n.width, n.height);
    this._visibleList = [];
};
C.prototype = {
    constructor: C,
    getType: function() {
        return "svg";
    },
    getViewportRoot: function() {
        return this._viewport;
    },
    getSvgDom: function() {
        return this._svgDom;
    },
    getSvgRoot: function() {
        return this._svgRoot;
    },
    getViewportRootOffset: function() {
        var t = this.getViewportRoot();
        if (t) return {
            offsetLeft: t.offsetLeft || 0,
            offsetTop: t.offsetTop || 0
        };
    },
    refresh: function() {
        var t = this.storage.getDisplayList(!0);
        this._paintList(t);
    },
    setBackgroundColor: function(t) {
        this._backgroundRoot && this._backgroundNode && this._backgroundRoot.removeChild(this._backgroundNode);
        var e = i("rect");
        e.setAttribute("width", this.getWidth());
        e.setAttribute("height", this.getHeight());
        e.setAttribute("x", 0);
        e.setAttribute("y", 0);
        e.setAttribute("id", 0);
        e.style.fill = t;
        this._backgroundRoot.appendChild(e);
        this._backgroundNode = e;
    },
    _paintList: function(t) {
        this.gradientManager.markAllUnused();
        this.clipPathManager.markAllUnused();
        this.shadowManager.markAllUnused();
        var e, n, i = this._svgRoot, r = this._visibleList, a = t.length, u = [];
        for(e = 0; e < a; e++){
            var A = t[e], h = (n = A) instanceof o ? f : n instanceof s ? p : n instanceof l ? g : f, d = B(A) || x(A);
            A.invisible || (A.__dirty && (h && h.brush(A), this.clipPathManager.update(A), A.style && (this.gradientManager.update(A.style.fill), this.gradientManager.update(A.style.stroke), this.shadowManager.update(d, A)), A.__dirty = !1), u.push(A));
        }
        var v, m = c(r, u);
        for(e = 0; e < m.length; e++){
            if ((S = m[e]).removed) for(var C = 0; C < S.count; C++){
                d = B(A = r[S.indices[C]]);
                var _ = x(A);
                b(i, d);
                b(i, _);
            }
        }
        for(e = 0; e < m.length; e++){
            var S;
            if ((S = m[e]).added) for(C = 0; C < S.count; C++){
                d = B(A = u[S.indices[C]]);
                _ = x(A);
                v ? y(i, d, v) : w(i, d);
                d ? y(i, _, d) : v ? y(i, _, v) : w(i, _);
                y(i, _, d);
                v = _ || d || v;
                this.gradientManager.addWithoutUpdate(d || _, A);
                this.shadowManager.addWithoutUpdate(d || _, A);
                this.clipPathManager.markUsed(A);
            }
            else if (!S.removed) for(C = 0; C < S.count; C++){
                d = B(A = u[S.indices[C]]);
                _ = x(A);
                d = B(A);
                _ = x(A);
                this.gradientManager.markUsed(A);
                this.gradientManager.addWithoutUpdate(d || _, A);
                this.shadowManager.markUsed(A);
                this.shadowManager.addWithoutUpdate(d || _, A);
                this.clipPathManager.markUsed(A);
                _ && y(i, _, d);
                v = d || _ || v;
            }
        }
        this.gradientManager.removeUnused();
        this.clipPathManager.removeUnused();
        this.shadowManager.removeUnused();
        this._visibleList = u;
    },
    _getDefs: function(t) {
        var e, n = this._svgDom;
        return 0 === (e = n.getElementsByTagName("defs")).length ? t ? ((e = n.insertBefore(i("defs"), n.firstChild)).contains || (e.contains = function(t) {
            var n = e.children;
            if (!n) return !1;
            for(var i = n.length - 1; i >= 0; --i)if (n[i] === t) return !0;
            return !1;
        }), e) : null : e[0];
    },
    resize: function(t, e) {
        var n = this._viewport;
        n.style.display = "none";
        var i = this._opts;
        if (null != t && (i.width = t), null != e && (i.height = e), t = this._getSize(0), e = this._getSize(1), n.style.display = "", this._width !== t || this._height !== e) {
            this._width = t;
            this._height = e;
            var r = n.style;
            r.width = t + "px";
            r.height = e + "px";
            var a = this._svgDom;
            a.setAttribute("width", t);
            a.setAttribute("height", e);
        }
        this._backgroundNode && (this._backgroundNode.setAttribute("width", t), this._backgroundNode.setAttribute("height", e));
    },
    getWidth: function() {
        return this._width;
    },
    getHeight: function() {
        return this._height;
    },
    _getSize: function(t) {
        var e = this._opts, n = [
            "width",
            "height"
        ][t], i = [
            "clientWidth",
            "clientHeight"
        ][t], r = [
            "paddingLeft",
            "paddingTop"
        ][t], a = [
            "paddingRight",
            "paddingBottom"
        ][t];
        if (null != e[n] && "auto" !== e[n]) return parseFloat(e[n]);
        var o = this.root, s = document.defaultView.getComputedStyle(o);
        return (o[i] || v(s[n]) || v(o.style[n])) - (v(s[r]) || 0) - (v(s[a]) || 0) | 0;
    },
    dispose: function() {
        this.root.innerHTML = "";
        this._svgRoot = this._backgroundRoot = this._svgDom = this._backgroundNode = this._viewport = this.storage = null;
    },
    clear: function() {
        this._viewport && this.root.removeChild(this._viewport);
    },
    toDataURL: function() {
        return this.refresh(), "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(this._svgDom.outerHTML.replace(/></g, ">\n\r<"));
    }
};
r.each([
    "getLayer",
    "insertLayer",
    "eachLayer",
    "eachBuiltinLayer",
    "eachOtherLayer",
    "getLayers",
    "modLayer",
    "delLayer",
    "clearLayer",
    "pathToImage"
], function(t) {
    var e;
    C.prototype[t] = (e = t, function() {
        a('In SVG mode painter not support method "' + e + '"');
    });
});
var _ = C;
export default _;
