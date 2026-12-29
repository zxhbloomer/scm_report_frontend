require("./module-51.js").__DEV__;
var i = require("./module-3.js"), r = require("./module-74.js"), a = require("./module-62.js"), o = a.formatTime, s = a.encodeHTML, l = a.addCommas, c = a.getTooltipMarker, u = require("./module-47.js"), A = require("./module-79.js"), h = require("./module-497.js"), d = require("./module-357.js"), f = require("./module-61.js"), p = f.getLayoutParams, g = f.mergeLayoutParam, v = require("./module-358.js").createTask, m = require("./module-131.js"), y = m.prepareSource, w = m.getSource, b = require("./module-174.js").retrieveRawValue, x = u.makeInner(), B = A.extend({
    type: "series.__base__",
    seriesIndex: 0,
    coordinateSystem: null,
    defaultOption: null,
    legendVisualProvider: null,
    visualColorAccessPath: "itemStyle.color",
    visualBorderColorAccessPath: "itemStyle.borderColor",
    layoutMode: null,
    init: function(t, e, n, i) {
        this.seriesIndex = this.componentIndex;
        this.dataTask = v({
            count: _,
            reset: S
        });
        this.dataTask.context = {
            model: this
        };
        this.mergeDefaultAndTheme(t, n);
        y(this);
        var r = this.getInitialData(t, n);
        I(r, this);
        this.dataTask.context.data = r;
        x(this).dataBeforeProcessed = r;
        C(this);
    },
    mergeDefaultAndTheme: function(t, e) {
        var n = this.layoutMode, r = n ? p(t) : {}, a = this.subType;
        A.hasClass(a) && (a += "Series");
        i.merge(t, e.getTheme().get(this.subType));
        i.merge(t, this.getDefaultOption());
        u.defaultEmphasis(t, "label", [
            "show"
        ]);
        this.fillDataTextStyle(t.data);
        n && g(t, r, n);
    },
    mergeOption: function(t, e) {
        t = i.merge(this.option, t, !0);
        this.fillDataTextStyle(t.data);
        var n = this.layoutMode;
        n && g(this.option, t, n);
        y(this);
        var r = this.getInitialData(t, e);
        I(r, this);
        this.dataTask.dirty();
        this.dataTask.context.data = r;
        x(this).dataBeforeProcessed = r;
        C(this);
    },
    fillDataTextStyle: function(t) {
        if (t && !i.isTypedArray(t)) for(var e = [
            "show"
        ], n = 0; n < t.length; n++)t[n] && t[n].label && u.defaultEmphasis(t[n], "label", e);
    },
    getInitialData: function() {},
    appendData: function(t) {
        this.getRawData().appendData(t.data);
    },
    getData: function(t) {
        var e = M(this);
        if (e) {
            var n = e.context.data;
            return null == t ? n : n.getLinkedData(t);
        }
        return x(this).data;
    },
    setData: function(t) {
        var e = M(this);
        if (e) {
            var n = e.context;
            n.data !== t && e.modifyOutputEnd && e.setOutputEnd(t.count());
            n.outputData = t;
            e !== this.dataTask && (n.data = t);
        }
        x(this).data = t;
    },
    getSource: function() {
        return w(this);
    },
    getRawData: function() {
        return x(this).dataBeforeProcessed;
    },
    getBaseAxis: function() {
        var t = this.coordinateSystem;
        return t && t.getBaseAxis && t.getBaseAxis();
    },
    formatTooltip: function(t, e, n, r) {
        var a = this, A = "html" === (r = r || "html") ? "<br/>" : "\n", h = "richText" === r, d = {}, f = 0;
        function p(t) {
            return {
                renderMode: r,
                content: s(l(t)),
                style: d
            };
        }
        var g = this.getData(), v = g.mapDimension("defaultedTooltip", !0), m = v.length, y = this.getRawValue(t), w = i.isArray(y), x = g.getItemVisual(t, "color");
        i.isObject(x) && x.colorStops && (x = (x.colorStops[0] || {}).color);
        x = x || "transparent";
        var B = m > 1 || w && !m ? function(n) {
            var u = i.reduce(n, function(t, e, n) {
                var i = g.getDimensionInfo(n);
                return t | (i && !1 !== i.tooltip && null != i.displayName);
            }, 0), A = [];
            function p(t, n) {
                var i = g.getDimensionInfo(n);
                if (i && !1 !== i.otherDims.tooltip) {
                    var p = i.type, v = "sub" + a.seriesIndex + "at" + f, m = c({
                        color: x,
                        type: "subItem",
                        renderMode: r,
                        markerId: v
                    }), y = "string" == typeof m ? m : m.content, w = (u ? y + s(i.displayName || "-") + ": " : "") + s("ordinal" === p ? t + "" : "time" === p ? e ? "" : o("yyyy/MM/dd hh:mm:ss", t) : l(t));
                    w && A.push(w);
                    h && (d[v] = x, ++f);
                }
            }
            v.length ? i.each(v, function(e) {
                p(b(g, t, e), e);
            }) : i.each(n, p);
            var m = u ? h ? "\n" : "<br/>" : "", y = m + A.join(m || ", ");
            return {
                renderMode: r,
                content: y,
                style: d
            };
        }(y) : p(m ? b(g, t, v[0]) : w ? y[0] : y), C = B.content, _ = a.seriesIndex + "at" + f, S = c({
            color: x,
            type: "item",
            renderMode: r,
            markerId: _
        });
        d[_] = x;
        ++f;
        var k = g.getName(t), I = this.name;
        u.isNameSpecified(this) || (I = "");
        I = I ? s(I) + (e ? ": " : A) : "";
        var L = "string" == typeof S ? S : S.content;
        return {
            html: e ? L + I + C : I + L + (k ? s(k) + ": " + C : C),
            markers: d
        };
    },
    isAnimationEnabled: function() {
        if (r.node) return !1;
        var t = this.getShallow("animation");
        return t && this.getData().count() > this.getShallow("animationThreshold") && (t = !1), t;
    },
    restoreData: function() {
        this.dataTask.dirty();
    },
    getColorFromPalette: function(t, e, n) {
        var i = this.ecModel, r = h.getColorFromPalette.call(this, t, e, n);
        return r || (r = i.getColorFromPalette(t, e, n)), r;
    },
    coordDimToDataDim: function(t) {
        return this.getRawData().mapDimension(t, !0);
    },
    getProgressive: function() {
        return this.get("progressive");
    },
    getProgressiveThreshold: function() {
        return this.get("progressiveThreshold");
    },
    getAxisTooltipData: null,
    getTooltipPosition: null,
    pipeTask: null,
    preventIncremental: null,
    pipelineContext: null
});
function C(t) {
    var e = t.name;
    u.isNameSpecified(t) || (t.name = function(t) {
        var e = t.getRawData(), n = e.mapDimension("seriesName", !0), r = [];
        return i.each(n, function(t) {
            var n = e.getDimensionInfo(t);
            n.displayName && r.push(n.displayName);
        }), r.join(" ");
    }(t) || e);
}
function _(t) {
    return t.model.getRawData().count();
}
function S(t) {
    var e = t.model;
    return e.setData(e.getRawData().cloneShallow()), k;
}
function k(t, e) {
    e.outputData && t.end > e.outputData.count() && e.model.getRawData().cloneShallow(e.outputData);
}
function I(t, e) {
    i.each(t.CHANGABLE_METHODS, function(n) {
        t.wrapMethod(n, i.curry(L, e));
    });
}
function L(t) {
    var e = M(t);
    e && e.setOutputEnd(this.count());
}
function M(t) {
    var e = (t.ecModel || {}).scheduler, n = e && e.getPipeline(t.uid);
    if (n) {
        var i = n.currentTask;
        if (i) {
            var r = i.agentStubMap;
            r && (i = r.get(t.uid));
        }
        return i;
    }
}
i.mixin(B, d);
i.mixin(B, h);
var T = B;
module.exports = T;
