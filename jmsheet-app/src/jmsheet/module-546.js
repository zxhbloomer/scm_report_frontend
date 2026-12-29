require("./module-51.js").__DEV__;
var i = require("./module-23.js"), r = require("./module-3.js"), a = require("./module-105.js").createSymbol, o = require("./module-32.js"), s = require("./module-540.js").makeBackground, l = require("./module-61.js"), c = r.curry, u = r.each, A = o.Group, h = i.extendComponentView({
    type: "legend.plain",
    newlineDisabled: !1,
    init: function() {
        this.group.add(this._contentGroup = new A);
        this._backgroundEl;
        this.group.add(this._selectorGroup = new A);
        this._isFirstRender = !0;
    },
    getContentGroup: function() {
        return this._contentGroup;
    },
    getSelectorGroup: function() {
        return this._selectorGroup;
    },
    render: function(t, e, n) {
        var i = this._isFirstRender;
        if (this._isFirstRender = !1, this.resetInner(), t.get("show", !0)) {
            var a = t.get("align"), o = t.get("orient");
            a && "auto" !== a || (a = "right" === t.get("left") && "vertical" === o ? "right" : "left");
            var c = t.get("selector", !0), u = t.get("selectorPosition", !0);
            !c || u && "auto" !== u || (u = "horizontal" === o ? "end" : "start");
            this.renderInner(a, t, e, n, c, o, u);
            var A = t.getBoxLayoutParams(), h = {
                width: n.getWidth(),
                height: n.getHeight()
            }, d = t.get("padding"), f = l.getLayoutRect(A, h, d), p = this.layoutInner(t, a, f, i, c, u), g = l.getLayoutRect(r.defaults({
                width: p.width,
                height: p.height
            }, A), h, d);
            this.group.attr("position", [
                g.x - p.x,
                g.y - p.y
            ]);
            this.group.add(this._backgroundEl = s(p, t));
        }
    },
    resetInner: function() {
        this.getContentGroup().removeAll();
        this._backgroundEl && this.group.remove(this._backgroundEl);
        this.getSelectorGroup().removeAll();
    },
    renderInner: function(t, e, n, i, a, o, s) {
        var l = this.getContentGroup(), h = r.createHashMap(), d = e.get("selectedMode"), v = [];
        n.eachRawSeries(function(t) {
            !t.get("legendHoverLink") && v.push(t.id);
        });
        u(e.getData(), function(r, a) {
            var o = r.get("name");
            if (this.newlineDisabled || "" !== o && "\n" !== o) {
                var s = n.getSeriesByName(o)[0];
                if (!h.get(o)) if (s) {
                    var u = s.getData(), m = u.getVisual("color"), y = u.getVisual("borderColor");
                    "function" == typeof m && (m = m(s.getDataParams(0)));
                    "function" == typeof y && (y = y(s.getDataParams(0)));
                    var w = u.getVisual("legendSymbol") || "roundRect", b = u.getVisual("symbol");
                    this._createItem(o, a, r, e, w, b, t, m, y, d).on("click", c(f, o, null, i, v)).on("mouseover", c(p, s.name, null, i, v)).on("mouseout", c(g, s.name, null, i, v));
                    h.set(o, !0);
                } else n.eachRawSeries(function(n) {
                    if (!h.get(o) && n.legendVisualProvider) {
                        var s = n.legendVisualProvider;
                        if (!s.containName(o)) return;
                        var l = s.indexOfName(o), u = s.getItemVisual(l, "color"), A = s.getItemVisual(l, "borderColor");
                        this._createItem(o, a, r, e, "roundRect", null, t, u, A, d).on("click", c(f, null, o, i, v)).on("mouseover", c(p, null, o, i, v)).on("mouseout", c(g, null, o, i, v));
                        h.set(o, !0);
                    }
                }, this);
            } else l.add(new A({
                newline: !0
            }));
        }, this);
        a && this._createSelector(a, e, i, o, s);
    },
    _createSelector: function(t, e, n, i, r) {
        var a = this.getSelectorGroup();
        u(t, function(t) {
            !function(t) {
                var i = t.type, r = new o.Text({
                    style: {
                        x: 0,
                        y: 0,
                        align: "center",
                        verticalAlign: "middle"
                    },
                    onclick: function() {
                        n.dispatchAction({
                            type: "all" === i ? "legendAllSelect" : "legendInverseSelect"
                        });
                    }
                });
                a.add(r);
                var s = e.getModel("selectorLabel"), l = e.getModel("emphasis.selectorLabel");
                o.setLabelStyle(r.style, r.hoverStyle = {}, s, l, {
                    defaultText: t.title,
                    isRectText: !1
                });
                o.setHoverStyle(r);
            }(t);
        });
    },
    _createItem: function(t, e, n, i, s, l, c, u, h, f) {
        var p = i.get("itemWidth"), g = i.get("itemHeight"), v = i.get("inactiveColor"), m = i.get("inactiveBorderColor"), y = i.get("symbolKeepAspect"), w = i.getModel("itemStyle"), b = i.isSelected(t), x = new A, B = n.getModel("textStyle"), C = n.get("icon"), _ = n.getModel("tooltip"), S = _.parentModel, k = a(s = C || s, 0, 0, p, g, b ? u : v, null == y || y);
        if (x.add(d(k, s, w, h, m, b)), !C && l && (l !== s || "none" === l)) {
            var I = .8 * g;
            "none" === l && (l = "circle");
            var L = a(l, (p - I) / 2, (g - I) / 2, I, I, b ? u : v, null == y || y);
            x.add(d(L, l, w, h, m, b));
        }
        var M = "left" === c ? p + 5 : -5, T = c, D = i.get("formatter"), F = t;
        "string" == typeof D && D ? F = D.replace("{name}", null != t ? t : "") : "function" == typeof D && (F = D(t));
        x.add(new o.Text({
            style: o.setTextStyle({}, B, {
                text: F,
                x: M,
                y: g / 2,
                textFill: b ? B.getTextColor() : v,
                textAlign: T,
                textVerticalAlign: "middle"
            })
        }));
        var E = new o.Rect({
            shape: x.getBoundingRect(),
            invisible: !0,
            tooltip: _.get("show") ? r.extend({
                content: t,
                formatter: S.get("formatter", !0) || function() {
                    return t;
                },
                formatterParams: {
                    componentType: "legend",
                    legendIndex: i.componentIndex,
                    name: t,
                    $vars: [
                        "name"
                    ]
                }
            }, _.option) : null
        });
        return x.add(E), x.eachChild(function(t) {
            t.silent = !0;
        }), E.silent = !f, this.getContentGroup().add(x), o.setHoverStyle(x), x.__legendDataIndex = e, x;
    },
    layoutInner: function(t, e, n, i, r, a) {
        var o = this.getContentGroup(), s = this.getSelectorGroup();
        l.box(t.get("orient"), o, t.get("itemGap"), n.width, n.height);
        var c = o.getBoundingRect(), u = [
            -c.x,
            -c.y
        ];
        if (r) {
            l.box("horizontal", s, t.get("selectorItemGap", !0));
            var A = s.getBoundingRect(), h = [
                -A.x,
                -A.y
            ], d = t.get("selectorButtonGap", !0), f = t.getOrient().index, p = 0 === f ? "width" : "height", g = 0 === f ? "height" : "width", v = 0 === f ? "y" : "x";
            "end" === a ? h[f] += c[p] + d : u[f] += A[p] + d;
            h[1 - f] += c[g] / 2 - A[g] / 2;
            s.attr("position", h);
            o.attr("position", u);
            var m = {
                x: 0,
                y: 0
            };
            return m[p] = c[p] + d + A[p], m[g] = Math.max(c[g], A[g]), m[v] = Math.min(0, A[v] + h[1 - f]), m;
        }
        return o.attr("position", u), this.group.getBoundingRect();
    },
    remove: function() {
        this.getContentGroup().removeAll();
        this._isFirstRender = !0;
    }
});
function d(t, e, n, i, r, a) {
    var o;
    return "line" !== e && e.indexOf("empty") < 0 ? (o = n.getItemStyle(), t.style.stroke = i, a || (o.stroke = r)) : o = n.getItemStyle([
        "borderWidth",
        "borderColor"
    ]), t.setStyle(o);
}
function f(t, e, n, i) {
    g(t, e, n, i);
    n.dispatchAction({
        type: "legendToggleSelect",
        name: null != t ? t : e
    });
    p(t, e, n, i);
}
function p(t, e, n, i) {
    var r = n.getZr().storage.getDisplayList()[0];
    r && r.useHoverLayer || n.dispatchAction({
        type: "highlight",
        seriesName: t,
        name: e,
        excludeSeriesId: i
    });
}
function g(t, e, n, i) {
    var r = n.getZr().storage.getDisplayList()[0];
    r && r.useHoverLayer || n.dispatchAction({
        type: "downplay",
        seriesName: t,
        name: e,
        excludeSeriesId: i
    });
}
module.exports = h;
