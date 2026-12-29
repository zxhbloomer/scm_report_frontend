var i = require("./module-475.js"), r = require("./module-74.js"), a = require("./module-3.js"), o = require("./module-1006.js"), s = require("./module-1010.js"), l = require("./module-1014.js"), c = require("./module-1016.js"), u = require("./module-1017.js"), A = !r.canvasSupported, h = {
    canvas: l
}, d = {};
var f = function(t, e, n) {
    n = n || {};
    this.dom = e;
    this.id = t;
    var i = this, l = new s, d = n.renderer;
    if (A) {
        if (!h.vml) throw new Error("You need to require 'zrender/vml/vml' to support IE8");
        d = "vml";
    } else d && h[d] || (d = "canvas");
    var f = new h[d](e, l, n, t);
    this.storage = l;
    this.painter = f;
    var p = r.node || r.worker ? null : new u(f.getViewportRoot(), f.root);
    this.handler = new o(l, f, p, f.root);
    this.animation = new c({
        stage: {
            update: a.bind(this.flush, this)
        }
    });
    this.animation.start();
    this._needsRefresh;
    var g = l.delFromStorage, v = l.addToStorage;
    l.delFromStorage = function(t) {
        g.call(l, t);
        t && t.removeSelfFromZr(i);
    };
    l.addToStorage = function(t) {
        v.call(l, t);
        t.addSelfToZr(i);
    };
};
f.prototype = {
    constructor: f,
    getId: function() {
        return this.id;
    },
    add: function(t) {
        this.storage.addRoot(t);
        this._needsRefresh = !0;
    },
    remove: function(t) {
        this.storage.delRoot(t);
        this._needsRefresh = !0;
    },
    configLayer: function(t, e) {
        this.painter.configLayer && this.painter.configLayer(t, e);
        this._needsRefresh = !0;
    },
    setBackgroundColor: function(t) {
        this.painter.setBackgroundColor && this.painter.setBackgroundColor(t);
        this._needsRefresh = !0;
    },
    refreshImmediately: function() {
        this._needsRefresh = this._needsRefreshHover = !1;
        this.painter.refresh();
        this._needsRefresh = this._needsRefreshHover = !1;
    },
    refresh: function() {
        this._needsRefresh = !0;
    },
    flush: function() {
        var t;
        this._needsRefresh && (t = !0, this.refreshImmediately());
        this._needsRefreshHover && (t = !0, this.refreshHoverImmediately());
        t && this.trigger("rendered");
    },
    addHover: function(t, e) {
        if (this.painter.addHover) {
            var n = this.painter.addHover(t, e);
            return this.refreshHover(), n;
        }
    },
    removeHover: function(t) {
        this.painter.removeHover && (this.painter.removeHover(t), this.refreshHover());
    },
    clearHover: function() {
        this.painter.clearHover && (this.painter.clearHover(), this.refreshHover());
    },
    refreshHover: function() {
        this._needsRefreshHover = !0;
    },
    refreshHoverImmediately: function() {
        this._needsRefreshHover = !1;
        this.painter.refreshHover && this.painter.refreshHover();
    },
    resize: function(t) {
        t = t || {};
        this.painter.resize(t.width, t.height);
        this.handler.resize();
    },
    clearAnimation: function() {
        this.animation.clear();
    },
    getWidth: function() {
        return this.painter.getWidth();
    },
    getHeight: function() {
        return this.painter.getHeight();
    },
    pathToImage: function(t, e) {
        return this.painter.pathToImage(t, e);
    },
    setCursorStyle: function(t) {
        this.handler.setCursorStyle(t);
    },
    findHover: function(t, e) {
        return this.handler.findHover(t, e);
    },
    on: function(t, e, n) {
        this.handler.on(t, e, n);
    },
    off: function(t, e) {
        this.handler.off(t, e);
    },
    trigger: function(t, e) {
        this.handler.trigger(t, e);
    },
    clear: function() {
        this.storage.delRoot();
        this.painter.clear();
    },
    dispose: function() {
        var t;
        this.animation.stop();
        this.clear();
        this.storage.dispose();
        this.painter.dispose();
        this.handler.dispose();
        this.animation = this.storage = this.painter = this.handler = null;
        t = this.id;
        delete d[t];
    }
};
exports.version = "4.3.2";
exports.init = function(t, e) {
    var n = new f(i(), t, e);
    return d[n.id] = n, n;
};
exports.dispose = function(t) {
    if (t) t.dispose();
    else {
        for(var e in d)d.hasOwnProperty(e) && d[e].dispose();
        d = {};
    }
    return this;
};
exports.getInstance = function(t) {
    return d[t];
};
exports.registerPainter = function(t, e) {
    h[t] = e;
};
