require("./module-51.js").__DEV__;
var i = require("./module-281.js"), r = require("./module-3.js"), a = require("./module-115.js"), o = require("./module-74.js"), s = require("./module-350.js"), l = require("./module-171.js"), c = require("./module-485.js"), u = require("./module-498.js"), A = require("./module-109.js"), h = require("./module-1036.js"), d = require("./module-1037.js"), f = require("./module-1039.js"), p = require("./module-79.js"), g = require("./module-80.js"), v = require("./module-287.js"), m = require("./module-116.js"), y = require("./module-32.js"), w = require("./module-47.js"), b = require("./module-149.js").throttle, x = require("./module-1040.js"), B = require("./module-1041.js"), C = require("./module-1042.js"), _ = require("./module-1043.js"), S = require("./module-1044.js"), k = require("./module-1045.js");
require("./module-499.js");
var I = require("./module-359.js"), L = r.assert, M = r.each, T = r.isFunction, D = r.isObject, F = p.parseClassType, E = {
    PROCESSOR: {
        FILTER: 1e3,
        SERIES_FILTER: 800,
        STATISTIC: 5e3
    },
    VISUAL: {
        LAYOUT: 1e3,
        PROGRESSIVE_LAYOUT: 1100,
        GLOBAL: 2e3,
        CHART: 3e3,
        POST_CHART_LAYOUT: 3500,
        COMPONENT: 4e3,
        BRUSH: 5e3
    }
}, O = "__flagInMainProcess", P = "__optionUpdated", N = /^[a-zA-Z0-9_]+$/;
function U(t, e) {
    return function(n, i, r) {
        e || !this._disposed ? (n = n && n.toLowerCase(), l.prototype[t].call(this, n, i, r)) : this.id;
    };
}
function Q() {
    l.call(this);
}
function R(t, e, n) {
    n = n || {};
    "string" == typeof e && (e = ut[e]);
    this.id;
    this.group;
    this._dom = t;
    var a = this._zr = i.init(t, {
        renderer: n.renderer || "canvas",
        devicePixelRatio: n.devicePixelRatio,
        width: n.width,
        height: n.height
    });
    this._throttledZrFlush = b(r.bind(a.flush, a), 17);
    (e = r.clone(e)) && d(e, !0);
    this._theme = e;
    this._chartsViews = [];
    this._chartsMap = {};
    this._componentsViews = [];
    this._componentsMap = {};
    this._coordSysMgr = new A;
    var o, c, h = this._api = (c = (o = this)._coordSysMgr, r.extend(new u(o), {
        getCoordinateSystems: r.bind(c.getCoordinateSystems, c),
        getComponentByElement: function(t) {
            for(; t;){
                var e = t.__ecComponentInfo;
                if (null != e) return o._model.getComponent(e.mainType, e.index);
                t = t.parent;
            }
        }
    }));
    function f(t, e) {
        return t.__prio - e.__prio;
    }
    s(ct, f);
    s(ot, f);
    this._scheduler = new _(this, h, ot, ct);
    l.call(this, this._ecEventProcessor = new it);
    this._messageCenter = new Q;
    this._initEvents();
    this.resize = r.bind(this.resize, this);
    this._pendingActions = [];
    a.animation.on("frame", this._onframe, this);
    (function(t, e) {
        t.on("rendered", function() {
            e.trigger("rendered");
            !t.animation.isFinished() || e[P] || e._scheduler.unfinished || e._pendingActions.length || e.trigger("finished");
        });
    })(a, this);
    r.setAsPrimitive(this);
}
Q.prototype.on = U("on", !0);
Q.prototype.off = U("off", !0);
Q.prototype.one = U("one", !0);
r.mixin(Q, l);
var H = R.prototype;
function j(t, e, n) {
    if (this._disposed) this.id;
    else {
        var i, r = this._model, a = this._coordSysMgr.getCoordinateSystems();
        e = w.parseFinder(r, e);
        for(var o = 0; o < a.length; o++){
            var s = a[o];
            if (s[t] && null != (i = s[t](r, e, n))) return i;
        }
    }
}
H._onframe = function() {
    if (!this._disposed) {
        var t = this._scheduler;
        if (this[P]) {
            var e = this[P].silent;
            this[O] = !0;
            V(this);
            z.update.call(this);
            this[O] = !1;
            this[P] = !1;
            q.call(this, e);
            X.call(this, e);
        } else if (t.unfinished) {
            var n = 1, i = this._model, r = this._api;
            t.unfinished = !1;
            do {
                var a = +new Date;
                t.performSeriesTasks(i);
                t.performDataProcessorTasks(i);
                W(this, i);
                t.performVisualTasks(i);
                $(this, this._model, r, "remain");
                n -= +new Date - a;
            }while (n > 0 && t.unfinished)
            t.unfinished || this._zr.flush();
        }
    }
};
H.getDom = function() {
    return this._dom;
};
H.getZr = function() {
    return this._zr;
};
H.setOption = function(t, e, n) {
    if (this._disposed) this.id;
    else {
        var i;
        if (D(e) && (n = e.lazyUpdate, i = e.silent, e = e.notMerge), this[O] = !0, !this._model || e) {
            var r = new h(this._api), a = this._theme, o = this._model = new c;
            o.scheduler = this._scheduler;
            o.init(null, null, a, r);
        }
        this._model.setOption(t, st);
        n ? (this[P] = {
            silent: i
        }, this[O] = !1) : (V(this), z.update.call(this), this._zr.flush(), this[P] = !1, this[O] = !1, q.call(this, i), X.call(this, i));
    }
};
H.setTheme = function() {
    console.error("ECharts#setTheme() is DEPRECATED in ECharts 3.0");
};
H.getModel = function() {
    return this._model;
};
H.getOption = function() {
    return this._model && this._model.getOption();
};
H.getWidth = function() {
    return this._zr.getWidth();
};
H.getHeight = function() {
    return this._zr.getHeight();
};
H.getDevicePixelRatio = function() {
    return this._zr.painter.dpr || window.devicePixelRatio || 1;
};
H.getRenderedCanvas = function(t) {
    if (o.canvasSupported) return (t = t || {}).pixelRatio = t.pixelRatio || 1, t.backgroundColor = t.backgroundColor || this._model.get("backgroundColor"), this._zr.painter.getRenderedCanvas(t);
};
H.getSvgDataURL = function() {
    if (o.svgSupported) {
        var t = this._zr, e = t.storage.getDisplayList();
        return r.each(e, function(t) {
            t.stopAnimation(!0);
        }), t.painter.toDataURL();
    }
};
H.getDataURL = function(t) {
    if (!this._disposed) {
        var e = (t = t || {}).excludeComponents, n = this._model, i = [], r = this;
        M(e, function(t) {
            n.eachComponent({
                mainType: t
            }, function(t) {
                var e = r._componentsMap[t.__viewId];
                e.group.ignore || (i.push(e), e.group.ignore = !0);
            });
        });
        var a = "svg" === this._zr.painter.getType() ? this.getSvgDataURL() : this.getRenderedCanvas(t).toDataURL("image/" + (t && t.type || "png"));
        return M(i, function(t) {
            t.group.ignore = !1;
        }), a;
    }
    this.id;
};
H.getConnectedDataURL = function(t) {
    if (this._disposed) this.id;
    else if (o.canvasSupported) {
        var e = "svg" === t.type, n = this.group, a = Math.min, s = Math.max, l = 1 / 0;
        if (dt[n]) {
            var c = l, u = l, A = -1 / 0, h = -1 / 0, d = [], f = t && t.pixelRatio || 1;
            r.each(ht, function(i, o) {
                if (i.group === n) {
                    var l = e ? i.getZr().painter.getSvgDom().innerHTML : i.getRenderedCanvas(r.clone(t)), f = i.getDom().getBoundingClientRect();
                    c = a(f.left, c);
                    u = a(f.top, u);
                    A = s(f.right, A);
                    h = s(f.bottom, h);
                    d.push({
                        dom: l,
                        left: f.left,
                        top: f.top
                    });
                }
            });
            var p = (A *= f) - (c *= f), g = (h *= f) - (u *= f), v = r.createCanvas(), m = i.init(v, {
                renderer: e ? "svg" : "canvas"
            });
            if (m.resize({
                width: p,
                height: g
            }), e) {
                var w = "";
                return M(d, function(t) {
                    var e = t.left - c, n = t.top - u;
                    w += '<g transform="translate(' + e + "," + n + ')">' + t.dom + "</g>";
                }), m.painter.getSvgRoot().innerHTML = w, t.connectedBackgroundColor && m.painter.setBackgroundColor(t.connectedBackgroundColor), m.refreshImmediately(), m.painter.toDataURL();
            }
            return t.connectedBackgroundColor && m.add(new y.Rect({
                shape: {
                    x: 0,
                    y: 0,
                    width: p,
                    height: g
                },
                style: {
                    fill: t.connectedBackgroundColor
                }
            })), M(d, function(t) {
                var e = new y.Image({
                    style: {
                        x: t.left * f - c,
                        y: t.top * f - u,
                        image: t.dom
                    }
                });
                m.add(e);
            }), m.refreshImmediately(), v.toDataURL("image/" + (t && t.type || "png"));
        }
        return this.getDataURL(t);
    }
};
H.convertToPixel = r.curry(j, "convertToPixel");
H.convertFromPixel = r.curry(j, "convertFromPixel");
H.containPixel = function(t, e) {
    if (!this._disposed) {
        var n, i = this._model;
        return t = w.parseFinder(i, t), r.each(t, function(t, i) {
            i.indexOf("Models") >= 0 && r.each(t, function(t) {
                var r = t.coordinateSystem;
                if (r && r.containPoint) n |= !!r.containPoint(e);
                else if ("seriesModels" === i) {
                    var a = this._chartsMap[t.__viewId];
                    a && a.containPoint && (n |= a.containPoint(e, t));
                }
            }, this);
        }, this), !!n;
    }
    this.id;
};
H.getVisual = function(t, e) {
    var n = this._model, i = (t = w.parseFinder(n, t, {
        defaultMainType: "series"
    })).seriesModel.getData(), r = t.hasOwnProperty("dataIndexInside") ? t.dataIndexInside : t.hasOwnProperty("dataIndex") ? i.indexOfRawIndex(t.dataIndex) : null;
    return null != r ? i.getItemVisual(r, e) : i.getVisual(e);
};
H.getViewOfComponentModel = function(t) {
    return this._componentsMap[t.__viewId];
};
H.getViewOfSeriesModel = function(t) {
    return this._chartsMap[t.__viewId];
};
var z = {
    prepareAndUpdate: function(t) {
        V(this);
        z.update.call(this, t);
    },
    update: function(t) {
        var e = this._model, n = this._api, i = this._zr, r = this._coordSysMgr, s = this._scheduler;
        if (e) {
            s.restoreData(e, t);
            s.performSeriesTasks(e);
            r.create(e, n);
            s.performDataProcessorTasks(e, t);
            W(this, e);
            r.update(e, n);
            J(e);
            s.performVisualTasks(e, t);
            Z(this, e, n, t);
            var l = e.get("backgroundColor") || "transparent";
            if (o.canvasSupported) i.setBackgroundColor(l);
            else {
                var c = a.parse(l);
                l = a.stringify(c, "rgb");
                0 === c[3] && (l = "transparent");
            }
            tt(e, n);
        }
    },
    updateTransform: function(t) {
        var e = this._model, n = this, i = this._api;
        if (e) {
            var a = [];
            e.eachComponent(function(r, o) {
                var s = n.getViewOfComponentModel(o);
                if (s && s.__alive) if (s.updateTransform) {
                    var l = s.updateTransform(o, e, i, t);
                    l && l.update && a.push(s);
                } else a.push(s);
            });
            var o = r.createHashMap();
            e.eachSeries(function(r) {
                var a = n._chartsMap[r.__viewId];
                if (a.updateTransform) {
                    var s = a.updateTransform(r, e, i, t);
                    s && s.update && o.set(r.uid, 1);
                } else o.set(r.uid, 1);
            });
            J(e);
            this._scheduler.performVisualTasks(e, t, {
                setDirty: !0,
                dirtyMap: o
            });
            $(n, e, i, t, o);
            tt(e, this._api);
        }
    },
    updateView: function(t) {
        var e = this._model;
        e && (m.markUpdateMethod(t, "updateView"), J(e), this._scheduler.performVisualTasks(e, t, {
            setDirty: !0
        }), Z(this, this._model, this._api, t), tt(e, this._api));
    },
    updateVisual: function(t) {
        z.update.call(this, t);
    },
    updateLayout: function(t) {
        z.update.call(this, t);
    }
};
function V(t) {
    var e = t._model, n = t._scheduler;
    n.restorePipelines(e);
    n.prepareStageTasks();
    Y(t, "component", e, n);
    Y(t, "chart", e, n);
    n.plan();
}
function G(t, e, n, i, a) {
    var o = t._model;
    if (i) {
        var s = {};
        s[i + "Id"] = n[i + "Id"];
        s[i + "Index"] = n[i + "Index"];
        s[i + "Name"] = n[i + "Name"];
        var l = {
            mainType: i,
            query: s
        };
        a && (l.subType = a);
        var c = n.excludeSeriesId;
        null != c && (c = r.createHashMap(w.normalizeToArray(c)));
        o && o.eachComponent(l, function(e) {
            c && null != c.get(e.id) || u(t["series" === i ? "_chartsMap" : "_componentsMap"][e.__viewId]);
        }, t);
    } else M(t._componentsViews.concat(t._chartsViews), u);
    function u(i) {
        i && i.__alive && i[e] && i[e](i.__model, o, t._api, n);
    }
}
function W(t, e) {
    var n = t._chartsMap, i = t._scheduler;
    e.eachSeries(function(t) {
        i.updateStreamModes(t, n[t.__viewId]);
    });
}
function K(t, e) {
    var n = t.type, i = t.escapeConnect, a = rt[n], o = a.actionInfo, s = (o.update || "update").split(":"), l = s.pop();
    s = null != s[0] && F(s[0]);
    this[O] = !0;
    var c = [
        t
    ], u = !1;
    t.batch && (u = !0, c = r.map(t.batch, function(e) {
        return (e = r.defaults(r.extend({}, e), t)).batch = null, e;
    }));
    var A, h = [], d = "highlight" === n || "downplay" === n;
    M(c, function(t) {
        (A = (A = a.action(t, this._model, this._api)) || r.extend({}, t)).type = o.event || A.type;
        h.push(A);
        d ? G(this, l, t, "series") : s && G(this, l, t, s.main, s.sub);
    }, this);
    "none" === l || d || s || (this[P] ? (V(this), z.update.call(this, t), this[P] = !1) : z[l].call(this, t));
    A = u ? {
        type: o.event || n,
        escapeConnect: i,
        batch: h
    } : h[0];
    this[O] = !1;
    !e && this._messageCenter.trigger(A.type, A);
}
function q(t) {
    for(var e = this._pendingActions; e.length;){
        var n = e.shift();
        K.call(this, n, t);
    }
}
function X(t) {
    !t && this.trigger("updated");
}
function Y(t, e, n, i) {
    for(var r = "component" === e, a = r ? t._componentsViews : t._chartsViews, o = r ? t._componentsMap : t._chartsMap, s = t._zr, l = t._api, c = 0; c < a.length; c++)a[c].__alive = !1;
    function u(t) {
        var e = "_ec_" + t.id + "_" + t.type, c = o[e];
        if (!c) {
            var u = F(t.type);
            (c = new (r ? v.getClass(u.main, u.sub) : m.getClass(u.sub))).init(n, l);
            o[e] = c;
            a.push(c);
            s.add(c.group);
        }
        t.__viewId = c.__id = e;
        c.__alive = !0;
        c.__model = t;
        c.group.__ecComponentInfo = {
            mainType: t.mainType,
            index: t.componentIndex
        };
        !r && i.prepareView(c, t, n, l);
    }
    r ? n.eachComponent(function(t, e) {
        "series" !== t && u(e);
    }) : n.eachSeries(u);
    for(c = 0; c < a.length;){
        var A = a[c];
        A.__alive ? c++ : (!r && A.renderTask.dispose(), s.remove(A.group), A.dispose(n, l), a.splice(c, 1), delete o[A.__id], A.__id = A.group.__ecComponentInfo = null);
    }
}
function J(t) {
    t.clearColorPalette();
    t.eachSeries(function(t) {
        t.clearColorPalette();
    });
}
function Z(t, e, n, i) {
    !function(t, e, n, i, r) {
        M(r || t._componentsViews, function(t) {
            var r = t.__model;
            t.render(r, e, n, i);
            nt(r, t);
        });
    }(t, e, n, i);
    M(t._chartsViews, function(t) {
        t.__alive = !1;
    });
    $(t, e, n, i);
    M(t._chartsViews, function(t) {
        t.__alive || t.remove(e, n);
    });
}
function $(t, e, n, i, r) {
    var a, s = t._scheduler;
    e.eachSeries(function(e) {
        var n = t._chartsMap[e.__viewId];
        n.__alive = !0;
        var o = n.renderTask;
        s.updatePayload(o, i);
        r && r.get(e.uid) && o.dirty();
        a |= o.perform(s.getPerformArgs(o));
        n.group.silent = !!e.get("silent");
        nt(e, n);
        (function(t, e) {
            var n = t.get("blendMode") || null;
            e.group.traverse(function(t) {
                t.isGroup || t.style.blend !== n && t.setStyle("blend", n);
                t.eachPendingDisplayable && t.eachPendingDisplayable(function(t) {
                    t.setStyle("blend", n);
                });
            });
        })(e, n);
    });
    s.unfinished |= a;
    (function(t, e) {
        var n = t._zr, i = n.storage, r = 0;
        i.traverse(function(t) {
            r++;
        });
        r > e.get("hoverLayerThreshold") && !o.node && e.eachSeries(function(e) {
            if (!e.preventUsingHoverLayer) {
                var n = t._chartsMap[e.__viewId];
                n.__alive && n.group.traverse(function(t) {
                    t.useHoverLayer = !0;
                });
            }
        });
    })(t, e);
    B(t._zr.dom, e);
}
function tt(t, e) {
    M(lt, function(n) {
        n(t, e);
    });
}
H.resize = function(t) {
    if (this._disposed) this.id;
    else {
        this._zr.resize(t);
        var e = this._model;
        if (this._loadingFX && this._loadingFX.resize(), e) {
            var n = e.resetOption("media"), i = t && t.silent;
            this[O] = !0;
            n && V(this);
            z.update.call(this);
            this[O] = !1;
            q.call(this, i);
            X.call(this, i);
        }
    }
};
H.showLoading = function(t, e) {
    if (this._disposed) this.id;
    else if (D(t) && (e = t, t = ""), t = t || "default", this.hideLoading(), At[t]) {
        var n = At[t](this._api, e), i = this._zr;
        this._loadingFX = n;
        i.add(n);
    }
};
H.hideLoading = function() {
    this._disposed ? this.id : (this._loadingFX && this._zr.remove(this._loadingFX), this._loadingFX = null);
};
H.makeActionFromEvent = function(t) {
    var e = r.extend({}, t);
    return e.type = at[t.type], e;
};
H.dispatchAction = function(t, e) {
    this._disposed ? this.id : (D(e) || (e = {
        silent: !!e
    }), rt[t.type] && this._model && (this[O] ? this._pendingActions.push(t) : (K.call(this, t, e.silent), e.flush ? this._zr.flush(!0) : !1 !== e.flush && o.browser.weChat && this._throttledZrFlush(), q.call(this, e.silent), X.call(this, e.silent))));
};
H.appendData = function(t) {
    if (this._disposed) this.id;
    else {
        var e = t.seriesIndex;
        this.getModel().getSeriesByIndex(e).appendData(t);
        this._scheduler.unfinished = !0;
    }
};
H.on = U("on", !1);
H.off = U("off", !1);
H.one = U("one", !1);
var et = [
    "click",
    "dblclick",
    "mouseover",
    "mouseout",
    "mousemove",
    "mousedown",
    "mouseup",
    "globalout",
    "contextmenu"
];
function nt(t, e) {
    var n = t.get("z"), i = t.get("zlevel");
    e.group.traverse(function(t) {
        "group" !== t.type && (null != n && (t.z = n), null != i && (t.zlevel = i));
    });
}
function it() {
    this.eventInfo;
}
H._initEvents = function() {
    M(et, function(t) {
        var e = function(e) {
            var n, i = this.getModel(), a = e.target;
            if ("globalout" === t) n = {};
            else if (a && null != a.dataIndex) {
                var o = a.dataModel || i.getSeriesByIndex(a.seriesIndex);
                n = o && o.getDataParams(a.dataIndex, a.dataType, a) || {};
            } else a && a.eventData && (n = r.extend({}, a.eventData));
            if (n) {
                var s = n.componentType, l = n.componentIndex;
                "markLine" !== s && "markPoint" !== s && "markArea" !== s || (s = "series", l = n.seriesIndex);
                var c = s && null != l && i.getComponent(s, l), u = c && this["series" === c.mainType ? "_chartsMap" : "_componentsMap"][c.__viewId];
                n.event = e;
                n.type = t;
                this._ecEventProcessor.eventInfo = {
                    targetEl: a,
                    packedEvent: n,
                    model: c,
                    view: u
                };
                this.trigger(t, n);
            }
        };
        e.zrEventfulCallAtLast = !0;
        this._zr.on(t, e, this);
    }, this);
    M(at, function(t, e) {
        this._messageCenter.on(e, function(t) {
            this.trigger(e, t);
        }, this);
    }, this);
};
H.isDisposed = function() {
    return this._disposed;
};
H.clear = function() {
    this._disposed ? this.id : this.setOption({
        series: []
    }, !0);
};
H.dispose = function() {
    if (this._disposed) this.id;
    else {
        this._disposed = !0;
        w.setAttribute(this.getDom(), gt, "");
        var t = this._api, e = this._model;
        M(this._componentsViews, function(n) {
            n.dispose(e, t);
        });
        M(this._chartsViews, function(n) {
            n.dispose(e, t);
        });
        this._zr.dispose();
        delete ht[this.id];
    }
};
r.mixin(R, l);
it.prototype = {
    constructor: it,
    normalizeQuery: function(t) {
        var e = {}, n = {}, i = {};
        if (r.isString(t)) {
            var a = F(t);
            e.mainType = a.main || null;
            e.subType = a.sub || null;
        } else {
            var o = [
                "Index",
                "Name",
                "Id"
            ], s = {
                name: 1,
                dataIndex: 1,
                dataType: 1
            };
            r.each(t, function(t, r) {
                for(var a = !1, l = 0; l < o.length; l++){
                    var c = o[l], u = r.lastIndexOf(c);
                    if (u > 0 && u === r.length - c.length) {
                        var A = r.slice(0, u);
                        "data" !== A && (e.mainType = A, e[c.toLowerCase()] = t, a = !0);
                    }
                }
                s.hasOwnProperty(r) && (n[r] = t, a = !0);
                a || (i[r] = t);
            });
        }
        return {
            cptQuery: e,
            dataQuery: n,
            otherQuery: i
        };
    },
    filter: function(t, e, n) {
        var i = this.eventInfo;
        if (!i) return !0;
        var r = i.targetEl, a = i.packedEvent, o = i.model, s = i.view;
        if (!o || !s) return !0;
        var l = e.cptQuery, c = e.dataQuery;
        return u(l, o, "mainType") && u(l, o, "subType") && u(l, o, "index", "componentIndex") && u(l, o, "name") && u(l, o, "id") && u(c, a, "name") && u(c, a, "dataIndex") && u(c, a, "dataType") && (!s.filterForExposedEvent || s.filterForExposedEvent(t, e.otherQuery, r, a));
        function u(t, e, n, i) {
            return null == t[n] || e[i || n] === t[n];
        }
    },
    afterTrigger: function() {
        this.eventInfo = null;
    }
};
var rt = {}, at = {}, ot = [], st = [], lt = [], ct = [], ut = {}, At = {}, ht = {}, dt = {}, ft = new Date - 0, pt = new Date - 0, gt = "_echarts_instance_";
function vt(t) {
    dt[t] = !1;
}
var mt = vt;
function yt(t) {
    return ht[w.getAttribute(t, gt)];
}
function wt(t, e) {
    ut[t] = e;
}
function bt(t) {
    st.push(t);
}
function xt(t, e) {
    _t(ot, t, e, 1e3);
}
function Bt(t, e, n) {
    "function" == typeof e && (n = e, e = "");
    var i = D(t) ? t.type : [
        t,
        t = {
            event: e
        }
    ][0];
    t.event = (t.event || i).toLowerCase();
    e = t.event;
    L(N.test(i) && N.test(e));
    rt[i] || (rt[i] = {
        action: n,
        actionInfo: t
    });
    at[e] = i;
}
function Ct(t, e) {
    _t(ct, t, e, 3e3, "visual");
}
function _t(t, e, n, i, r) {
    (T(e) || D(e)) && (n = e, e = i);
    var a = _.wrapStageHandler(n, r);
    return a.__prio = e, a.__raw = n, t.push(a), a;
}
function St(t, e) {
    At[t] = e;
}
Ct(2e3, x);
bt(d);
xt(900, f);
St("default", C);
Bt({
    type: "highlight",
    event: "highlight",
    update: "highlight"
}, r.noop);
Bt({
    type: "downplay",
    event: "downplay",
    update: "downplay"
}, r.noop);
wt("light", S);
wt("dark", k);
exports.version = "4.9.0";
exports.dependencies = {
    zrender: "4.3.2"
};
exports.PRIORITY = E;
exports.init = function(t, e, n) {
    var i = yt(t);
    if (i) return i;
    var r = new R(t, e, n);
    return r.id = "ec_" + ft++, ht[r.id] = r, w.setAttribute(t, gt, r.id), function(t) {
        var e = "__connectUpdateStatus";
        function n(t, n) {
            for(var i = 0; i < t.length; i++)t[i][e] = n;
        }
        M(at, function(i, r) {
            t._messageCenter.on(r, function(i) {
                if (dt[t.group] && 0 !== t[e]) {
                    if (i && i.escapeConnect) return;
                    var r = t.makeActionFromEvent(i), a = [];
                    M(ht, function(e) {
                        e !== t && e.group === t.group && a.push(e);
                    });
                    n(a, 0);
                    M(a, function(t) {
                        1 !== t[e] && t.dispatchAction(r);
                    });
                    n(a, 2);
                }
            });
        });
    }(r), r;
};
exports.connect = function(t) {
    if (r.isArray(t)) {
        var e = t;
        t = null;
        M(e, function(e) {
            null != e.group && (t = e.group);
        });
        t = t || "g_" + pt++;
        M(e, function(e) {
            e.group = t;
        });
    }
    return dt[t] = !0, t;
};
exports.disConnect = vt;
exports.disconnect = mt;
exports.dispose = function(t) {
    "string" == typeof t ? t = ht[t] : t instanceof R || (t = yt(t));
    t instanceof R && !t.isDisposed() && t.dispose();
};
exports.getInstanceByDom = yt;
exports.getInstanceById = function(t) {
    return ht[t];
};
exports.registerTheme = wt;
exports.registerPreprocessor = bt;
exports.registerProcessor = xt;
exports.registerPostUpdate = function(t) {
    lt.push(t);
};
exports.registerAction = Bt;
exports.registerCoordinateSystem = function(t, e) {
    A.register(t, e);
};
exports.getCoordinateSystemDimensions = function(t) {
    var e = A.get(t);
    if (e) return e.getDimensionsInfo ? e.getDimensionsInfo() : e.dimensions.slice();
};
exports.registerLayout = function(t, e) {
    _t(ct, t, e, 1e3, "layout");
};
exports.registerVisual = Ct;
exports.registerLoading = St;
exports.extendComponentModel = function(t) {
    return p.extend(t);
};
exports.extendComponentView = function(t) {
    return v.extend(t);
};
exports.extendSeriesModel = function(t) {
    return g.extend(t);
};
exports.extendChartView = function(t) {
    return m.extend(t);
};
exports.setCanvasCreator = function(t) {
    r.$override("createCanvas", t);
};
exports.registerMap = function(t, e, n) {
    I.registerMap(t, e, n);
};
exports.getMap = function(t) {
    var e = I.retrieveMap(t);
    return e && e[0] && {
        geoJson: e[0].geoJSON,
        specialAreas: e[0].specialAreas
    };
};
exports.dataTool = {};
var kt = require("./module-501.js");
!function() {
    for(var t in kt)kt.hasOwnProperty(t) && (exports[t] = kt[t]);
}();
