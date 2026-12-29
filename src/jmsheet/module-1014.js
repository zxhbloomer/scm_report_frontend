var i = require("./module-283.js").devicePixelRatio, r = require("./module-3.js"), a = require("./module-232.js"), o = require("./module-66.js"), s = require("./module-350.js"), l = require("./module-1015.js"), c = require("./module-482.js"), u = require("./module-196.js"), A = require("./module-74.js"), h = 1e5, d = 314159, f = .01;
function p(t) {
    return parseInt(t, 10);
}
var g = new o(0, 0, 0, 0), v = new o(0, 0, 0, 0);
var m = function(t, e, n) {
    this.type = "canvas";
    var a = !t.nodeName || "CANVAS" === t.nodeName.toUpperCase();
    this._opts = n = r.extend({}, n || {});
    this.dpr = n.devicePixelRatio || i;
    this._singleCanvas = a;
    this.root = t;
    var o = t.style;
    o && (o["-webkit-tap-highlight-color"] = "transparent", o["-webkit-user-select"] = o["user-select"] = o["-webkit-touch-callout"] = "none", t.innerHTML = "");
    this.storage = e;
    var s = this._zlevelList = [], c = this._layers = {};
    if (this._layerConfig = {}, this._needsManuallyCompositing = !1, a) {
        var u = t.width, A = t.height;
        null != n.width && (u = n.width);
        null != n.height && (A = n.height);
        this.dpr = n.devicePixelRatio || 1;
        t.width = u * this.dpr;
        t.height = A * this.dpr;
        this._width = u;
        this._height = A;
        var h = new l(t, this, this.dpr);
        h.__builtin__ = !0;
        h.initContext();
        c[314159] = h;
        h.zlevel = d;
        s.push(d);
        this._domRoot = t;
    } else {
        this._width = this._getSize(0);
        this._height = this._getSize(1);
        var f = this._domRoot = function(t, e) {
            var n = document.createElement("div");
            return n.style.cssText = [
                "position:relative",
                "width:" + t + "px",
                "height:" + e + "px",
                "padding:0",
                "margin:0",
                "border-width:0"
            ].join(";") + ";", n;
        }(this._width, this._height);
        t.appendChild(f);
    }
    this._hoverlayer = null;
    this._hoverElements = [];
};
m.prototype = {
    constructor: m,
    getType: function() {
        return "canvas";
    },
    isSingleCanvas: function() {
        return this._singleCanvas;
    },
    getViewportRoot: function() {
        return this._domRoot;
    },
    getViewportRootOffset: function() {
        var t = this.getViewportRoot();
        if (t) return {
            offsetLeft: t.offsetLeft || 0,
            offsetTop: t.offsetTop || 0
        };
    },
    refresh: function(t) {
        var e = this.storage.getDisplayList(!0), n = this._zlevelList;
        this._redrawId = Math.random();
        this._paintList(e, t, this._redrawId);
        for(var i = 0; i < n.length; i++){
            var r = n[i], a = this._layers[r];
            if (!a.__builtin__ && a.refresh) {
                var o = 0 === i ? this._backgroundColor : null;
                a.refresh(o);
            }
        }
        return this.refreshHover(), this;
    },
    addHover: function(t, e) {
        if (!t.__hoverMir) {
            var n = new t.constructor({
                style: t.style,
                shape: t.shape,
                z: t.z,
                z2: t.z2,
                silent: t.silent
            });
            return n.__from = t, t.__hoverMir = n, e && n.setStyle(e), this._hoverElements.push(n), n;
        }
    },
    removeHover: function(t) {
        var e = t.__hoverMir, n = this._hoverElements, i = r.indexOf(n, e);
        i >= 0 && n.splice(i, 1);
        t.__hoverMir = null;
    },
    clearHover: function(t) {
        for(var e = this._hoverElements, n = 0; n < e.length; n++){
            var i = e[n].__from;
            i && (i.__hoverMir = null);
        }
        e.length = 0;
    },
    refreshHover: function() {
        var t = this._hoverElements, e = t.length, n = this._hoverlayer;
        if (n && n.clear(), e) {
            s(t, this.storage.displayableSortFunc);
            n || (n = this._hoverlayer = this.getLayer(h));
            var i = {};
            n.ctx.save();
            for(var r = 0; r < e;){
                var a = t[r], o = a.__from;
                o && o.__zr ? (r++, o.invisible || (a.transform = o.transform, a.invTransform = o.invTransform, a.__clipPaths = o.__clipPaths, this._doPaintEl(a, n, !0, i))) : (t.splice(r, 1), o.__hoverMir = null, e--);
            }
            n.ctx.restore();
        }
    },
    getHoverLayer: function() {
        return this.getLayer(h);
    },
    _paintList: function(t, e, n) {
        if (this._redrawId === n) {
            e = e || !1;
            this._updateLayerStatus(t);
            var i = this._doPaintList(t, e);
            if (this._needsManuallyCompositing && this._compositeManually(), !i) {
                var r = this;
                c(function() {
                    r._paintList(t, e, n);
                });
            }
        }
    },
    _compositeManually: function() {
        var t = this.getLayer(d).ctx, e = this._domRoot.width, n = this._domRoot.height;
        t.clearRect(0, 0, e, n);
        this.eachBuiltinLayer(function(i) {
            i.virtual && t.drawImage(i.dom, 0, 0, e, n);
        });
    },
    _doPaintList: function(t, e) {
        for(var n = [], i = 0; i < this._zlevelList.length; i++){
            var a = this._zlevelList[i];
            (l = this._layers[a]).__builtin__ && l !== this._hoverlayer && (l.__dirty || e) && n.push(l);
        }
        for(var o = !0, s = 0; s < n.length; s++){
            var l, c = (l = n[s]).ctx, u = {};
            c.save();
            var h = e ? l.__startIndex : l.__drawIndex, d = !e && l.incremental && Date.now, f = d && Date.now(), p = l.zlevel === this._zlevelList[0] ? this._backgroundColor : null;
            if (l.__startIndex === l.__endIndex) l.clear(!1, p);
            else if (h === l.__startIndex) {
                var g = t[h];
                g.incremental && g.notClear && !e || l.clear(!1, p);
            }
            -1 === h && (console.error("For some unknown reason. drawIndex is -1"), h = l.__startIndex);
            for(var v = h; v < l.__endIndex; v++){
                var m = t[v];
                if (this._doPaintEl(m, l, e, u), m.__dirty = m.__dirtyText = !1, d) {
                    if (Date.now() - f > 15) break;
                }
            }
            l.__drawIndex = v;
            l.__drawIndex < l.__endIndex && (o = !1);
            u.prevElClipPaths && c.restore();
            c.restore();
        }
        return A.wxa && r.each(this._layers, function(t) {
            t && t.ctx && t.ctx.draw && t.ctx.draw();
        }), o;
    },
    _doPaintEl: function(t, e, n, i) {
        var r = e.ctx, a = t.transform;
        if ((e.__dirty || n) && !t.invisible && 0 !== t.style.opacity && (!a || a[0] || a[3]) && (!t.culling || !function(t, e, n) {
            return g.copy(t.getBoundingRect()), t.transform && g.applyTransform(t.transform), v.width = e, v.height = n, !g.intersect(v);
        }(t, this._width, this._height))) {
            var o = t.__clipPaths, s = i.prevElClipPaths;
            s && !function(t, e) {
                if (t === e) return !1;
                if (!t || !e || t.length !== e.length) return !0;
                for(var n = 0; n < t.length; n++)if (t[n] !== e[n]) return !0;
                return !1;
            }(o, s) || (s && (r.restore(), i.prevElClipPaths = null, i.prevEl = null), o && (r.save(), function(t, e) {
                for(var n = 0; n < t.length; n++){
                    var i = t[n];
                    i.setTransform(e);
                    e.beginPath();
                    i.buildPath(e, i.shape);
                    e.clip();
                    i.restoreTransform(e);
                }
            }(o, r), i.prevElClipPaths = o));
            t.beforeBrush && t.beforeBrush(r);
            t.brush(r, i.prevEl || null);
            i.prevEl = t;
            t.afterBrush && t.afterBrush(r);
        }
    },
    getLayer: function(t, e) {
        this._singleCanvas && !this._needsManuallyCompositing && (t = d);
        var n = this._layers[t];
        return n || ((n = new l("zr_" + t, this, this.dpr)).zlevel = t, n.__builtin__ = !0, this._layerConfig[t] ? r.merge(n, this._layerConfig[t], !0) : this._layerConfig[t - f] && r.merge(n, this._layerConfig[t - f], !0), e && (n.virtual = e), this.insertLayer(t, n), n.initContext()), n;
    },
    insertLayer: function(t, e) {
        var n = this._layers, i = this._zlevelList, r = i.length, o = null, s = -1, l = this._domRoot;
        if (n[t]) a("ZLevel " + t + " has been used already");
        else if (function(t) {
            return !!t && (!!t.__builtin__ || "function" == typeof t.resize && "function" == typeof t.refresh);
        }(e)) {
            if (r > 0 && t > i[0]) {
                for(s = 0; s < r - 1 && !(i[s] < t && i[s + 1] > t); s++);
                o = n[i[s]];
            }
            if (i.splice(s + 1, 0, t), n[t] = e, !e.virtual) if (o) {
                var c = o.dom;
                c.nextSibling ? l.insertBefore(e.dom, c.nextSibling) : l.appendChild(e.dom);
            } else l.firstChild ? l.insertBefore(e.dom, l.firstChild) : l.appendChild(e.dom);
        } else a("Layer of zlevel " + t + " is not valid");
    },
    eachLayer: function(t, e) {
        var n, i, r = this._zlevelList;
        for(i = 0; i < r.length; i++)n = r[i], t.call(e, this._layers[n], n);
    },
    eachBuiltinLayer: function(t, e) {
        var n, i, r, a = this._zlevelList;
        for(r = 0; r < a.length; r++)i = a[r], (n = this._layers[i]).__builtin__ && t.call(e, n, i);
    },
    eachOtherLayer: function(t, e) {
        var n, i, r, a = this._zlevelList;
        for(r = 0; r < a.length; r++)i = a[r], (n = this._layers[i]).__builtin__ || t.call(e, n, i);
    },
    getLayers: function() {
        return this._layers;
    },
    _updateLayerStatus: function(t) {
        function e(t) {
            r && (r.__endIndex !== t && (r.__dirty = !0), r.__endIndex = t);
        }
        if (this.eachBuiltinLayer(function(t, e) {
            t.__dirty = t.__used = !1;
        }), this._singleCanvas) for(var n = 1; n < t.length; n++){
            if ((s = t[n]).zlevel !== t[n - 1].zlevel || s.incremental) {
                this._needsManuallyCompositing = !0;
                break;
            }
        }
        var i, r = null, o = 0;
        for(n = 0; n < t.length; n++){
            var s, l, c = (s = t[n]).zlevel;
            i !== c && (i = c, o = 0);
            s.incremental ? ((l = this.getLayer(c + .001, this._needsManuallyCompositing)).incremental = !0, o = 1) : l = this.getLayer(c + (o > 0 ? f : 0), this._needsManuallyCompositing);
            l.__builtin__ || a("ZLevel " + c + " has been used by unkown layer " + l.id);
            l !== r && (l.__used = !0, l.__startIndex !== n && (l.__dirty = !0), l.__startIndex = n, l.incremental ? l.__drawIndex = -1 : l.__drawIndex = n, e(n), r = l);
            s.__dirty && (l.__dirty = !0, l.incremental && l.__drawIndex < 0 && (l.__drawIndex = n));
        }
        e(n);
        this.eachBuiltinLayer(function(t, e) {
            !t.__used && t.getElementCount() > 0 && (t.__dirty = !0, t.__startIndex = t.__endIndex = t.__drawIndex = 0);
            t.__dirty && t.__drawIndex < 0 && (t.__drawIndex = t.__startIndex);
        });
    },
    clear: function() {
        return this.eachBuiltinLayer(this._clearLayer), this;
    },
    _clearLayer: function(t) {
        t.clear();
    },
    setBackgroundColor: function(t) {
        this._backgroundColor = t;
    },
    configLayer: function(t, e) {
        if (e) {
            var n = this._layerConfig;
            n[t] ? r.merge(n[t], e, !0) : n[t] = e;
            for(var i = 0; i < this._zlevelList.length; i++){
                var a = this._zlevelList[i];
                if (a === t || a === t + f) {
                    var o = this._layers[a];
                    r.merge(o, n[t], !0);
                }
            }
        }
    },
    delLayer: function(t) {
        var e = this._layers, n = this._zlevelList, i = e[t];
        i && (i.dom.parentNode.removeChild(i.dom), delete e[t], n.splice(r.indexOf(n, t), 1));
    },
    resize: function(t, e) {
        if (this._domRoot.style) {
            var n = this._domRoot;
            n.style.display = "none";
            var i = this._opts;
            if (null != t && (i.width = t), null != e && (i.height = e), t = this._getSize(0), e = this._getSize(1), n.style.display = "", this._width !== t || e !== this._height) {
                for(var a in n.style.width = t + "px", n.style.height = e + "px", this._layers)this._layers.hasOwnProperty(a) && this._layers[a].resize(t, e);
                r.each(this._progressiveLayers, function(n) {
                    n.resize(t, e);
                });
                this.refresh(!0);
            }
            this._width = t;
            this._height = e;
        } else {
            if (null == t || null == e) return;
            this._width = t;
            this._height = e;
            this.getLayer(d).resize(t, e);
        }
        return this;
    },
    clearLayer: function(t) {
        var e = this._layers[t];
        e && e.clear();
    },
    dispose: function() {
        this.root.innerHTML = "";
        this.root = this.storage = this._domRoot = this._layers = null;
    },
    getRenderedCanvas: function(t) {
        if (t = t || {}, this._singleCanvas && !this._compositeManually) return this._layers[314159].dom;
        var e = new l("image", this, t.pixelRatio || this.dpr);
        if (e.initContext(), e.clear(!1, t.backgroundColor || this._backgroundColor), t.pixelRatio <= this.dpr) {
            this.refresh();
            var n = e.dom.width, i = e.dom.height, r = e.ctx;
            this.eachLayer(function(t) {
                t.__builtin__ ? r.drawImage(t.dom, 0, 0, n, i) : t.renderToCanvas && (e.ctx.save(), t.renderToCanvas(e.ctx), e.ctx.restore());
            });
        } else for(var a = {}, o = this.storage.getDisplayList(!0), s = 0; s < o.length; s++){
            var c = o[s];
            this._doPaintEl(c, e, !0, a);
        }
        return e.dom;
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
        return (o[i] || p(s[n]) || p(o.style[n])) - (p(s[r]) || 0) - (p(s[a]) || 0) | 0;
    },
    pathToImage: function(t, e) {
        e = e || this.dpr;
        var n = document.createElement("canvas"), i = n.getContext("2d"), r = t.getBoundingRect(), a = t.style, o = a.shadowBlur * e, s = a.shadowOffsetX * e, l = a.shadowOffsetY * e, c = a.hasStroke() ? a.lineWidth : 0, A = Math.max(c / 2, -s + o), h = Math.max(c / 2, s + o), d = Math.max(c / 2, -l + o), f = Math.max(c / 2, l + o), p = r.width + A + h, g = r.height + d + f;
        n.width = p * e;
        n.height = g * e;
        i.scale(e, e);
        i.clearRect(0, 0, p, g);
        i.dpr = e;
        var v = {
            position: t.position,
            rotation: t.rotation,
            scale: t.scale
        };
        t.position = [
            A - r.x,
            d - r.y
        ];
        t.rotation = 0;
        t.scale = [
            1,
            1
        ];
        t.updateTransform();
        t && t.brush(i);
        var m = new u({
            style: {
                x: 0,
                y: 0,
                image: n
            }
        });
        return null != v.position && (m.position = t.position = v.position), null != v.rotation && (m.rotation = t.rotation = v.rotation), null != v.scale && (m.scale = t.scale = v.scale), m;
    }
};
var y = m;
module.exports = y;
