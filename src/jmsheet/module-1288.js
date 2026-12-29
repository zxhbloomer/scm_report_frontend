var i = require("./module-3.js"), r = require("./module-355.js"), a = require("./module-114.js"), o = require("./module-555.js"), s = require("./module-32.js"), l = require("./module-38.js"), c = require("./module-203.js"), u = require("./module-556.js"), A = require("./module-47.js"), h = l.linearMap, d = i.each, f = Math.min, p = Math.max, g = o.extend({
    type: "visualMap.continuous",
    init: function() {
        g.superApply(this, "init", arguments);
        this._shapes = {};
        this._dataInterval = [];
        this._handleEnds = [];
        this._orient;
        this._useHandle;
        this._hoverLinkDataIndices = [];
        this._dragging;
        this._hovering;
    },
    doRender: function(t, e, n, i) {
        i && "selectDataRange" === i.type && i.from === this.uid || this._buildView();
    },
    _buildView: function() {
        this.group.removeAll();
        var t = this.visualMapModel, e = this.group;
        this._orient = t.get("orient");
        this._useHandle = t.get("calculable");
        this._resetInterval();
        this._renderBar(e);
        var n = t.get("text");
        this._renderEndsText(e, n, 0);
        this._renderEndsText(e, n, 1);
        this._updateView(!0);
        this.renderBackground(e);
        this._updateView();
        this._enableHoverLinkToSeries();
        this._enableHoverLinkFromSeries();
        this.positionGroup(e);
    },
    _renderEndsText: function(t, e, n) {
        if (e) {
            var i = e[1 - n];
            i = null != i ? i + "" : "";
            var r = this.visualMapModel, a = r.get("textGap"), o = r.itemSize, l = this._shapes.barGroup, c = this._applyTransform([
                o[0] / 2,
                0 === n ? -a : o[1] + a
            ], l), u = this._applyTransform(0 === n ? "bottom" : "top", l), A = this._orient, h = this.visualMapModel.textStyleModel;
            this.group.add(new s.Text({
                style: {
                    x: c[0],
                    y: c[1],
                    textVerticalAlign: "horizontal" === A ? "middle" : u,
                    textAlign: "horizontal" === A ? u : "center",
                    text: i,
                    textFont: h.getFont(),
                    textFill: h.getTextColor()
                }
            }));
        }
    },
    _renderBar: function(t) {
        var e = this.visualMapModel, n = this._shapes, r = e.itemSize, a = this._orient, o = this._useHandle, s = u.getItemAlign(e, this.api, r), l = n.barGroup = this._createBarGroup(s);
        l.add(n.outOfRange = v());
        l.add(n.inRange = v(null, o ? y(this._orient) : null, i.bind(this._dragHandle, this, "all", !1), i.bind(this._dragHandle, this, "all", !0)));
        var c = e.textStyleModel.getTextRect("国"), A = p(c.width, c.height);
        o && (n.handleThumbs = [], n.handleLabels = [], n.handleLabelPoints = [], this._createHandle(l, 0, r, A, a, s), this._createHandle(l, 1, r, A, a, s));
        this._createIndicator(l, r, A, a);
        t.add(l);
    },
    _createHandle: function(t, e, n, r, o) {
        var l = i.bind(this._dragHandle, this, e, !1), c = i.bind(this._dragHandle, this, e, !0), u = v(function(t, e) {
            return 0 === t ? [
                [
                    0,
                    0
                ],
                [
                    e,
                    0
                ],
                [
                    e,
                    -e
                ]
            ] : [
                [
                    0,
                    0
                ],
                [
                    e,
                    0
                ],
                [
                    e,
                    e
                ]
            ];
        }(e, r), y(this._orient), l, c);
        u.position[0] = n[0];
        t.add(u);
        var A = this.visualMapModel.textStyleModel, h = new s.Text({
            draggable: !0,
            drift: l,
            onmousemove: function(t) {
                a.stop(t.event);
            },
            ondragend: c,
            style: {
                x: 0,
                y: 0,
                text: "",
                textFont: A.getFont(),
                textFill: A.getTextColor()
            }
        });
        this.group.add(h);
        var d = [
            "horizontal" === o ? r / 2 : 1.5 * r,
            "horizontal" === o ? 0 === e ? -1.5 * r : 1.5 * r : 0 === e ? -r / 2 : r / 2
        ], f = this._shapes;
        f.handleThumbs[e] = u;
        f.handleLabelPoints[e] = d;
        f.handleLabels[e] = h;
    },
    _createIndicator: function(t, e, n, i) {
        var r = v([
            [
                0,
                0
            ]
        ], "move");
        r.position[0] = e[0];
        r.attr({
            invisible: !0,
            silent: !0
        });
        t.add(r);
        var a = this.visualMapModel.textStyleModel, o = new s.Text({
            silent: !0,
            invisible: !0,
            style: {
                x: 0,
                y: 0,
                text: "",
                textFont: a.getFont(),
                textFill: a.getTextColor()
            }
        });
        this.group.add(o);
        var l = [
            "horizontal" === i ? n / 2 : 9,
            0
        ], c = this._shapes;
        c.indicator = r;
        c.indicatorLabel = o;
        c.indicatorLabelPoint = l;
    },
    _dragHandle: function(t, e, n, i) {
        if (this._useHandle) {
            if (this._dragging = !e, !e) {
                var r = this._applyTransform([
                    n,
                    i
                ], this._shapes.barGroup, !0);
                this._updateInterval(t, r[1]);
                this._updateView();
            }
            e === !this.visualMapModel.get("realtime") && this.api.dispatchAction({
                type: "selectDataRange",
                from: this.uid,
                visualMapId: this.visualMapModel.id,
                selected: this._dataInterval.slice()
            });
            e ? !this._hovering && this._clearHoverLinkToSeries() : m(this.visualMapModel) && this._doHoverLinkToSeries(this._handleEnds[t], !1);
        }
    },
    _resetInterval: function() {
        var t = this.visualMapModel, e = this._dataInterval = t.getSelected(), n = t.getExtent(), i = [
            0,
            t.itemSize[1]
        ];
        this._handleEnds = [
            h(e[0], n, i, !0),
            h(e[1], n, i, !0)
        ];
    },
    _updateInterval: function(t, e) {
        e = e || 0;
        var n = this.visualMapModel, i = this._handleEnds, r = [
            0,
            n.itemSize[1]
        ];
        c(e, i, r, t, 0);
        var a = n.getExtent();
        this._dataInterval = [
            h(i[0], r, a, !0),
            h(i[1], r, a, !0)
        ];
    },
    _updateView: function(t) {
        var e = this.visualMapModel, n = e.getExtent(), i = this._shapes, r = [
            0,
            e.itemSize[1]
        ], a = t ? r : this._handleEnds, o = this._createBarVisual(this._dataInterval, n, a, "inRange"), s = this._createBarVisual(n, n, r, "outOfRange");
        i.inRange.setStyle({
            fill: o.barColor,
            opacity: o.opacity
        }).setShape("points", o.barPoints);
        i.outOfRange.setStyle({
            fill: s.barColor,
            opacity: s.opacity
        }).setShape("points", s.barPoints);
        this._updateHandle(a, o);
    },
    _createBarVisual: function(t, e, n, i) {
        var a = {
            forceState: i,
            convertOpacityToAlpha: !0
        }, o = this._makeColorGradient(t, a), s = [
            this.getControllerVisual(t[0], "symbolSize", a),
            this.getControllerVisual(t[1], "symbolSize", a)
        ], l = this._createBarPoints(n, s);
        return {
            barColor: new r(0, 0, 0, 1, o),
            barPoints: l,
            handlesColor: [
                o[0].color,
                o[o.length - 1].color
            ]
        };
    },
    _makeColorGradient: function(t, e) {
        var n = [], i = (t[1] - t[0]) / 100;
        n.push({
            color: this.getControllerVisual(t[0], "color", e),
            offset: 0
        });
        for(var r = 1; r < 100; r++){
            var a = t[0] + i * r;
            if (a > t[1]) break;
            n.push({
                color: this.getControllerVisual(a, "color", e),
                offset: r / 100
            });
        }
        return n.push({
            color: this.getControllerVisual(t[1], "color", e),
            offset: 1
        }), n;
    },
    _createBarPoints: function(t, e) {
        var n = this.visualMapModel.itemSize;
        return [
            [
                n[0] - e[0],
                t[0]
            ],
            [
                n[0],
                t[0]
            ],
            [
                n[0],
                t[1]
            ],
            [
                n[0] - e[1],
                t[1]
            ]
        ];
    },
    _createBarGroup: function(t) {
        var e = this._orient, n = this.visualMapModel.get("inverse");
        return new s.Group("horizontal" !== e || n ? "horizontal" === e && n ? {
            scale: "bottom" === t ? [
                -1,
                1
            ] : [
                1,
                1
            ],
            rotation: -Math.PI / 2
        } : "vertical" !== e || n ? {
            scale: "left" === t ? [
                1,
                1
            ] : [
                -1,
                1
            ]
        } : {
            scale: "left" === t ? [
                1,
                -1
            ] : [
                -1,
                -1
            ]
        } : {
            scale: "bottom" === t ? [
                1,
                1
            ] : [
                -1,
                1
            ],
            rotation: Math.PI / 2
        });
    },
    _updateHandle: function(t, e) {
        if (this._useHandle) {
            var n = this._shapes, i = this.visualMapModel, r = n.handleThumbs, a = n.handleLabels;
            d([
                0,
                1
            ], function(o) {
                var l = r[o];
                l.setStyle("fill", e.handlesColor[o]);
                l.position[1] = t[o];
                var c = s.applyTransform(n.handleLabelPoints[o], s.getTransform(l, this.group));
                a[o].setStyle({
                    x: c[0],
                    y: c[1],
                    text: i.formatValueText(this._dataInterval[o]),
                    textVerticalAlign: "middle",
                    textAlign: this._applyTransform("horizontal" === this._orient ? 0 === o ? "bottom" : "top" : "left", n.barGroup)
                });
            }, this);
        }
    },
    _showIndicator: function(t, e, n, i) {
        var r = this.visualMapModel, a = r.getExtent(), o = r.itemSize, l = [
            0,
            o[1]
        ], c = h(t, a, l, !0), u = this._shapes, A = u.indicator;
        if (A) {
            A.position[1] = c;
            A.attr("invisible", !1);
            A.setShape("points", function(t, e, n, i) {
                return t ? [
                    [
                        0,
                        -f(e, p(n, 0))
                    ],
                    [
                        6,
                        0
                    ],
                    [
                        0,
                        f(e, p(i - n, 0))
                    ]
                ] : [
                    [
                        0,
                        0
                    ],
                    [
                        5,
                        -5
                    ],
                    [
                        5,
                        5
                    ]
                ];
            }(!!n, i, c, o[1]));
            var d = this.getControllerVisual(t, "color", {
                convertOpacityToAlpha: !0
            });
            A.setStyle("fill", d);
            var g = s.applyTransform(u.indicatorLabelPoint, s.getTransform(A, this.group)), v = u.indicatorLabel;
            v.attr("invisible", !1);
            var m = this._applyTransform("left", u.barGroup), y = this._orient;
            v.setStyle({
                text: (n || "") + r.formatValueText(e),
                textVerticalAlign: "horizontal" === y ? m : "middle",
                textAlign: "horizontal" === y ? "center" : m,
                x: g[0],
                y: g[1]
            });
        }
    },
    _enableHoverLinkToSeries: function() {
        var t = this;
        this._shapes.barGroup.on("mousemove", function(e) {
            if (t._hovering = !0, !t._dragging) {
                var n = t.visualMapModel.itemSize, i = t._applyTransform([
                    e.offsetX,
                    e.offsetY
                ], t._shapes.barGroup, !0, !0);
                i[1] = f(p(0, i[1]), n[1]);
                t._doHoverLinkToSeries(i[1], 0 <= i[0] && i[0] <= n[0]);
            }
        }).on("mouseout", function() {
            t._hovering = !1;
            !t._dragging && t._clearHoverLinkToSeries();
        });
    },
    _enableHoverLinkFromSeries: function() {
        var t = this.api.getZr();
        this.visualMapModel.option.hoverLink ? (t.on("mouseover", this._hoverLinkFromSeriesMouseOver, this), t.on("mouseout", this._hideIndicator, this)) : this._clearHoverLinkFromSeries();
    },
    _doHoverLinkToSeries: function(t, e) {
        var n = this.visualMapModel, i = n.itemSize;
        if (n.option.hoverLink) {
            var r = [
                0,
                i[1]
            ], a = n.getExtent();
            t = f(p(r[0], t), r[1]);
            var o = function(t, e, n) {
                var i = 6, r = t.get("hoverLinkDataSize");
                r && (i = h(r, e, n, !0) / 2);
                return i;
            }(n, a, r), s = [
                t - o,
                t + o
            ], l = h(t, r, a, !0), c = [
                h(s[0], r, a, !0),
                h(s[1], r, a, !0)
            ];
            s[0] < r[0] && (c[0] = -1 / 0);
            s[1] > r[1] && (c[1] = 1 / 0);
            e && (c[0] === -1 / 0 ? this._showIndicator(l, c[1], "< ", o) : c[1] === 1 / 0 ? this._showIndicator(l, c[0], "> ", o) : this._showIndicator(l, l, "≈ ", o));
            var d = this._hoverLinkDataIndices, g = [];
            (e || m(n)) && (g = this._hoverLinkDataIndices = n.findTargetDataIndices(c));
            var v = A.compressBatches(d, g);
            this._dispatchHighDown("downplay", u.makeHighDownBatch(v[0], n));
            this._dispatchHighDown("highlight", u.makeHighDownBatch(v[1], n));
        }
    },
    _hoverLinkFromSeriesMouseOver: function(t) {
        var e = t.target, n = this.visualMapModel;
        if (e && null != e.dataIndex) {
            var i = this.ecModel.getSeriesByIndex(e.seriesIndex);
            if (n.isTargetSeries(i)) {
                var r = i.getData(e.dataType), a = r.get(n.getDataDimension(r), e.dataIndex, !0);
                isNaN(a) || this._showIndicator(a, a);
            }
        }
    },
    _hideIndicator: function() {
        var t = this._shapes;
        t.indicator && t.indicator.attr("invisible", !0);
        t.indicatorLabel && t.indicatorLabel.attr("invisible", !0);
    },
    _clearHoverLinkToSeries: function() {
        this._hideIndicator();
        var t = this._hoverLinkDataIndices;
        this._dispatchHighDown("downplay", u.makeHighDownBatch(t, this.visualMapModel));
        t.length = 0;
    },
    _clearHoverLinkFromSeries: function() {
        this._hideIndicator();
        var t = this.api.getZr();
        t.off("mouseover", this._hoverLinkFromSeriesMouseOver);
        t.off("mouseout", this._hideIndicator);
    },
    _applyTransform: function(t, e, n, r) {
        var a = s.getTransform(e, r ? null : this.group);
        return s[i.isArray(t) ? "applyTransform" : "transformDirection"](t, a, n);
    },
    _dispatchHighDown: function(t, e) {
        e && e.length && this.api.dispatchAction({
            type: t,
            batch: e
        });
    },
    dispose: function() {
        this._clearHoverLinkFromSeries();
        this._clearHoverLinkToSeries();
    },
    remove: function() {
        this._clearHoverLinkFromSeries();
        this._clearHoverLinkToSeries();
    }
});
function v(t, e, n, i) {
    return new s.Polygon({
        shape: {
            points: t
        },
        draggable: !!n,
        cursor: e,
        drift: n,
        onmousemove: function(t) {
            a.stop(t.event);
        },
        ondragend: i
    });
}
function m(t) {
    var e = t.get("hoverLinkOnHandle");
    return !!(null == e ? t.get("realtime") : e);
}
function y(t) {
    return "vertical" === t ? "ns-resize" : "ew-resize";
}
var w = g;
module.exports = w;
