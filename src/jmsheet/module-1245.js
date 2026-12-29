var i = require("./module-23.js"), r = require("./module-3.js"), a = require("./module-74.js"), o = require("./module-1246.js"), s = require("./module-1247.js"), l = require("./module-62.js"), c = require("./module-38.js"), u = require("./module-32.js"), A = require("./module-537.js"), h = require("./module-61.js"), d = require("./module-75.js"), f = require("./module-538.js"), p = require("./module-110.js"), g = require("./module-298.js"), v = require("./module-47.js").getTooltipRenderMode, m = r.bind, y = r.each, w = c.parsePercent, b = new u.Rect({
    shape: {
        x: -1,
        y: -1,
        width: 2,
        height: 2
    }
}), x = i.extendComponentView({
    type: "tooltip",
    init: function(t, e) {
        if (!a.node) {
            var n, i = t.getComponent("tooltip"), r = i.get("renderMode");
            this._renderMode = v(r);
            "html" === this._renderMode ? (n = new o(e.getDom(), e, {
                appendToBody: i.get("appendToBody", !0)
            }), this._newLine = "<br/>") : (n = new s(e), this._newLine = "\n");
            this._tooltipContent = n;
        }
    },
    render: function(t, e, n) {
        if (!a.node) {
            this.group.removeAll();
            this._tooltipModel = t;
            this._ecModel = e;
            this._api = n;
            this._lastDataByCoordSys = null;
            this._alwaysShowContent = t.get("alwaysShowContent");
            var i = this._tooltipContent;
            i.update(t);
            i.setEnterable(t.get("enterable"));
            this._initGlobalListener();
            this._keepShow();
        }
    },
    _initGlobalListener: function() {
        var t = this._tooltipModel.get("triggerOn");
        f.register("itemTooltip", this._api, m(function(e, n, i) {
            "none" !== t && (t.indexOf(e) >= 0 ? this._tryShow(n, i) : "leave" === e && this._hide(i));
        }, this));
    },
    _keepShow: function() {
        var t = this._tooltipModel, e = this._ecModel, n = this._api;
        if (null != this._lastX && null != this._lastY && "none" !== t.get("triggerOn")) {
            var i = this;
            clearTimeout(this._refreshUpdateTimeout);
            this._refreshUpdateTimeout = setTimeout(function() {
                !n.isDisposed() && i.manuallyShowTip(t, e, n, {
                    x: i._lastX,
                    y: i._lastY
                });
            });
        }
    },
    manuallyShowTip: function(t, e, n, i) {
        if (i.from !== this.uid && !a.node) {
            var r = C(i, n);
            this._ticket = "";
            var o = i.dataByCoordSys;
            if (i.tooltip && null != i.x && null != i.y) {
                var s = b;
                s.position = [
                    i.x,
                    i.y
                ];
                s.update();
                s.tooltip = i.tooltip;
                this._tryShow({
                    offsetX: i.x,
                    offsetY: i.y,
                    target: s
                }, r);
            } else if (o) this._tryShow({
                offsetX: i.x,
                offsetY: i.y,
                position: i.position,
                dataByCoordSys: i.dataByCoordSys,
                tooltipOption: i.tooltipOption
            }, r);
            else if (null != i.seriesIndex) {
                if (this._manuallyAxisShowTip(t, e, n, i)) return;
                var l = A(i, e), c = l.point[0], u = l.point[1];
                null != c && null != u && this._tryShow({
                    offsetX: c,
                    offsetY: u,
                    position: i.position,
                    target: l.el
                }, r);
            } else null != i.x && null != i.y && (n.dispatchAction({
                type: "updateAxisPointer",
                x: i.x,
                y: i.y
            }), this._tryShow({
                offsetX: i.x,
                offsetY: i.y,
                position: i.position,
                target: n.getZr().findHover(i.x, i.y).target
            }, r));
        }
    },
    manuallyHideTip: function(t, e, n, i) {
        var r = this._tooltipContent;
        !this._alwaysShowContent && this._tooltipModel && r.hideLater(this._tooltipModel.get("hideDelay"));
        this._lastX = this._lastY = null;
        i.from !== this.uid && this._hide(C(i, n));
    },
    _manuallyAxisShowTip: function(t, e, n, i) {
        var r = i.seriesIndex, a = i.dataIndex, o = e.getComponent("axisPointer").coordSysAxesInfo;
        if (null != r && null != a && null != o) {
            var s = e.getSeriesByIndex(r);
            if (s) {
                if ("axis" === (t = B([
                    s.getData().getItemModel(a),
                    s,
                    (s.coordinateSystem || {}).model,
                    t
                ])).get("trigger")) return n.dispatchAction({
                    type: "updateAxisPointer",
                    seriesIndex: r,
                    dataIndex: a,
                    position: i.position
                }), !0;
            }
        }
    },
    _tryShow: function(t, e) {
        var n = t.target;
        if (this._tooltipModel) {
            this._lastX = t.offsetX;
            this._lastY = t.offsetY;
            var i = t.dataByCoordSys;
            i && i.length ? this._showAxisTooltip(i, t) : n && null != n.dataIndex ? (this._lastDataByCoordSys = null, this._showSeriesItemTooltip(t, n, e)) : n && n.tooltip ? (this._lastDataByCoordSys = null, this._showComponentItemTooltip(t, n, e)) : (this._lastDataByCoordSys = null, this._hide(e));
        }
    },
    _showOrMove: function(t, e) {
        var n = t.get("showDelay");
        e = r.bind(e, this);
        clearTimeout(this._showTimout);
        n > 0 ? this._showTimout = setTimeout(e, n) : e();
    },
    _showAxisTooltip: function(t, e) {
        var n = this._ecModel, i = this._tooltipModel, a = [
            e.offsetX,
            e.offsetY
        ], o = [], s = [], c = B([
            e.tooltipOption,
            i
        ]), u = this._renderMode, A = this._newLine, h = {};
        y(t, function(t) {
            y(t.dataByAxis, function(t) {
                var e = n.getComponent(t.axisDim + "Axis", t.axisIndex), i = t.value, a = [];
                if (e && null != i) {
                    var c = g.getValueLabel(i, e.axis, n, t.seriesDataIndices, t.valueLabelOpt);
                    r.each(t.seriesDataIndices, function(o) {
                        var l = n.getSeriesByIndex(o.seriesIndex), A = o.dataIndexInside, d = l && l.getDataParams(A);
                        if (d.axisDim = t.axisDim, d.axisIndex = t.axisIndex, d.axisType = t.axisType, d.axisId = t.axisId, d.axisValue = p.getAxisRawValue(e.axis, i), d.axisValueLabel = c, d) {
                            s.push(d);
                            var f, g = l.formatTooltip(A, !0, null, u);
                            if (r.isObject(g)) {
                                f = g.html;
                                var v = g.markers;
                                r.merge(h, v);
                            } else f = g;
                            a.push(f);
                        }
                    });
                    var d = c;
                    "html" !== u ? o.push(a.join(A)) : o.push((d ? l.encodeHTML(d) + A : "") + a.join(A));
                }
            });
        }, this);
        o.reverse();
        o = o.join(this._newLine + this._newLine);
        var d = e.position;
        this._showOrMove(c, function() {
            this._updateContentNotChangedOnAxis(t) ? this._updatePosition(c, d, a[0], a[1], this._tooltipContent, s) : this._showTooltipContent(c, o, s, Math.random(), a[0], a[1], d, void 0, h);
        });
    },
    _showSeriesItemTooltip: function(t, e, n) {
        var i = this._ecModel, a = e.seriesIndex, o = i.getSeriesByIndex(a), s = e.dataModel || o, l = e.dataIndex, c = e.dataType, u = s.getData(c), A = B([
            u.getItemModel(l),
            s,
            o && (o.coordinateSystem || {}).model,
            this._tooltipModel
        ]), h = A.get("trigger");
        if (null == h || "item" === h) {
            var d, f, p = s.getDataParams(l, c), g = s.formatTooltip(l, !1, c, this._renderMode);
            r.isObject(g) ? (d = g.html, f = g.markers) : (d = g, f = null);
            var v = "item_" + s.name + "_" + l;
            this._showOrMove(A, function() {
                this._showTooltipContent(A, d, p, v, t.offsetX, t.offsetY, t.position, t.target, f);
            });
            n({
                type: "showTip",
                dataIndexInside: l,
                dataIndex: u.getRawIndex(l),
                seriesIndex: a,
                from: this.uid
            });
        }
    },
    _showComponentItemTooltip: function(t, e, n) {
        var i = e.tooltip;
        if ("string" == typeof i) {
            i = {
                content: i,
                formatter: i
            };
        }
        var r = new d(i, this._tooltipModel, this._ecModel), a = r.get("content"), o = Math.random();
        this._showOrMove(r, function() {
            this._showTooltipContent(r, a, r.get("formatterParams") || {}, o, t.offsetX, t.offsetY, t.position, e);
        });
        n({
            type: "showTip",
            from: this.uid
        });
    },
    _showTooltipContent: function(t, e, n, i, r, a, o, s, c) {
        if (this._ticket = "", t.get("showContent") && t.get("show")) {
            var u = this._tooltipContent, A = t.get("formatter");
            o = o || t.get("position");
            var h = e;
            if (A && "string" == typeof A) h = l.formatTpl(A, n, !0);
            else if ("function" == typeof A) {
                var d = m(function(e, i) {
                    e === this._ticket && (u.setContent(i, c, t), this._updatePosition(t, o, r, a, u, n, s));
                }, this);
                this._ticket = i;
                h = A(n, i, d);
            }
            u.setContent(h, c, t);
            u.show(t);
            this._updatePosition(t, o, r, a, u, n, s);
        }
    },
    _updatePosition: function(t, e, n, i, a, o, s) {
        var l = this._api.getWidth(), c = this._api.getHeight();
        e = e || t.get("position");
        var u = a.getSize(), A = t.get("align"), d = t.get("verticalAlign"), f = s && s.getBoundingRect().clone();
        if (s && f.applyTransform(s.transform), "function" == typeof e && (e = e([
            n,
            i
        ], o, a.el, f, {
            viewSize: [
                l,
                c
            ],
            contentSize: u.slice()
        })), r.isArray(e)) n = w(e[0], l), i = w(e[1], c);
        else if (r.isObject(e)) {
            e.width = u[0];
            e.height = u[1];
            var p = h.getLayoutRect(e, {
                width: l,
                height: c
            });
            n = p.x;
            i = p.y;
            A = null;
            d = null;
        } else if ("string" == typeof e && s) {
            var g = function(t, e, n) {
                var i = n[0], r = n[1], a = 5, o = 0, s = 0, l = e.width, c = e.height;
                switch(t){
                    case "inside":
                        o = e.x + l / 2 - i / 2;
                        s = e.y + c / 2 - r / 2;
                        break;
                    case "top":
                        o = e.x + l / 2 - i / 2;
                        s = e.y - r - a;
                        break;
                    case "bottom":
                        o = e.x + l / 2 - i / 2;
                        s = e.y + c + a;
                        break;
                    case "left":
                        o = e.x - i - a;
                        s = e.y + c / 2 - r / 2;
                        break;
                    case "right":
                        o = e.x + l + a;
                        s = e.y + c / 2 - r / 2;
                }
                return [
                    o,
                    s
                ];
            }(e, f, u);
            n = g[0];
            i = g[1];
        } else {
            g = function(t, e, n, i, r, a, o) {
                var s = n.getOuterSize(), l = s.width, c = s.height;
                null != a && (t + l + a > i ? t -= l + a : t += a);
                null != o && (e + c + o > r ? e -= c + o : e += o);
                return [
                    t,
                    e
                ];
            }(n, i, a, l, c, A ? null : 20, d ? null : 20);
            n = g[0];
            i = g[1];
        }
        if (A && (n -= _(A) ? u[0] / 2 : "right" === A ? u[0] : 0), d && (i -= _(d) ? u[1] / 2 : "bottom" === d ? u[1] : 0), t.get("confine")) {
            g = function(t, e, n, i, r) {
                var a = n.getOuterSize(), o = a.width, s = a.height;
                return t = Math.min(t + o, i) - o, e = Math.min(e + s, r) - s, t = Math.max(t, 0), e = Math.max(e, 0), [
                    t,
                    e
                ];
            }(n, i, a, l, c);
            n = g[0];
            i = g[1];
        }
        a.moveTo(n, i);
    },
    _updateContentNotChangedOnAxis: function(t) {
        var e = this._lastDataByCoordSys, n = !!e && e.length === t.length;
        return n && y(e, function(e, i) {
            var r = e.dataByAxis || {}, a = (t[i] || {}).dataByAxis || [];
            (n &= r.length === a.length) && y(r, function(t, e) {
                var i = a[e] || {}, r = t.seriesDataIndices || [], o = i.seriesDataIndices || [];
                (n &= t.value === i.value && t.axisType === i.axisType && t.axisId === i.axisId && r.length === o.length) && y(r, function(t, e) {
                    var i = o[e];
                    n &= t.seriesIndex === i.seriesIndex && t.dataIndex === i.dataIndex;
                });
            });
        }), this._lastDataByCoordSys = t, !!n;
    },
    _hide: function(t) {
        this._lastDataByCoordSys = null;
        t({
            type: "hideTip",
            from: this.uid
        });
    },
    dispose: function(t, e) {
        a.node || (this._tooltipContent.dispose(), f.unregister("itemTooltip", e));
    }
});
function B(t) {
    for(var e = t.pop(); t.length;){
        var n = t.pop();
        n && (d.isInstance(n) && (n = n.get("tooltip", !0)), "string" == typeof n && (n = {
            formatter: n
        }), e = new d(n, e, e.ecModel));
    }
    return e;
}
function C(t, e) {
    return t.dispatchAction || r.bind(e.dispatchAction, e);
}
function _(t) {
    return "center" === t || "middle" === t;
}
module.exports = x;
