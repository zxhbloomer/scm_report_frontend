var i = require("./module-3.js"), r = require("./module-114.js"), a = require("./module-32.js"), o = require("./module-149.js"), s = require("./module-205.js"), l = require("./module-38.js"), c = require("./module-61.js"), u = require("./module-203.js"), A = a.Rect, h = l.linearMap, d = l.asc, f = i.bind, p = i.each, g = "horizontal", v = "vertical", m = [
    "line",
    "bar",
    "candlestick",
    "scatter"
], y = s.extend({
    type: "dataZoom.slider",
    init: function(t, e) {
        this._displayables = {};
        this._orient;
        this._range;
        this._handleEnds;
        this._size;
        this._handleWidth;
        this._handleHeight;
        this._location;
        this._dragging;
        this._dataShadowInfo;
        this.api = e;
    },
    render: function(t, e, n, i) {
        y.superApply(this, "render", arguments);
        o.createOrUpdate(this, "_dispatchZoomAction", this.dataZoomModel.get("throttle"), "fixRate");
        this._orient = t.get("orient");
        !1 !== this.dataZoomModel.get("show") ? (i && "dataZoom" === i.type && i.from === this.uid || this._buildView(), this._updateView()) : this.group.removeAll();
    },
    remove: function() {
        y.superApply(this, "remove", arguments);
        o.clear(this, "_dispatchZoomAction");
    },
    dispose: function() {
        y.superApply(this, "dispose", arguments);
        o.clear(this, "_dispatchZoomAction");
    },
    _buildView: function() {
        var t = this.group;
        t.removeAll();
        this._resetLocation();
        this._resetInterval();
        var e = this._displayables.barGroup = new a.Group;
        this._renderBackground();
        this._renderHandle();
        this._renderDataShadow();
        t.add(e);
        this._positionGroup();
    },
    _resetLocation: function() {
        var t = this.dataZoomModel, e = this.api, n = this._findCoordRect(), r = {
            width: e.getWidth(),
            height: e.getHeight()
        }, a = this._orient === g ? {
            right: r.width - n.x - n.width,
            top: r.height - 30 - 7,
            width: n.width,
            height: 30
        } : {
            right: 7,
            top: n.y,
            width: 30,
            height: n.height
        }, o = c.getLayoutParams(t.option);
        i.each([
            "right",
            "top",
            "width",
            "height"
        ], function(t) {
            "ph" === o[t] && (o[t] = a[t]);
        });
        var s = c.getLayoutRect(o, r, t.padding);
        this._location = {
            x: s.x,
            y: s.y
        };
        this._size = [
            s.width,
            s.height
        ];
        this._orient === v && this._size.reverse();
    },
    _positionGroup: function() {
        var t = this.group, e = this._location, n = this._orient, i = this.dataZoomModel.getFirstTargetAxisModel(), r = i && i.get("inverse"), a = this._displayables.barGroup, o = (this._dataShadowInfo || {}).otherAxisInverse;
        a.attr(n !== g || r ? n === g && r ? {
            scale: o ? [
                -1,
                1
            ] : [
                -1,
                -1
            ]
        } : n !== v || r ? {
            scale: o ? [
                -1,
                -1
            ] : [
                -1,
                1
            ],
            rotation: Math.PI / 2
        } : {
            scale: o ? [
                1,
                -1
            ] : [
                1,
                1
            ],
            rotation: Math.PI / 2
        } : {
            scale: o ? [
                1,
                1
            ] : [
                1,
                -1
            ]
        });
        var s = t.getBoundingRect([
            a
        ]);
        t.attr("position", [
            e.x - s.x,
            e.y - s.y
        ]);
    },
    _getViewExtent: function() {
        return [
            0,
            this._size[0]
        ];
    },
    _renderBackground: function() {
        var t = this.dataZoomModel, e = this._size, n = this._displayables.barGroup;
        n.add(new A({
            silent: !0,
            shape: {
                x: 0,
                y: 0,
                width: e[0],
                height: e[1]
            },
            style: {
                fill: t.get("backgroundColor")
            },
            z2: -40
        }));
        n.add(new A({
            shape: {
                x: 0,
                y: 0,
                width: e[0],
                height: e[1]
            },
            style: {
                fill: "transparent"
            },
            z2: 0,
            onclick: i.bind(this._onClickPanelClick, this)
        }));
    },
    _renderDataShadow: function() {
        var t = this._dataShadowInfo = this._prepareDataShadowInfo();
        if (t) {
            var e = this._size, n = t.series, r = n.getRawData(), o = n.getShadowDim ? n.getShadowDim() : t.otherDim;
            if (null != o) {
                var s = r.getDataExtent(o), l = .3 * (s[1] - s[0]);
                s = [
                    s[0] - l,
                    s[1] + l
                ];
                var c, u = [
                    0,
                    e[1]
                ], A = [
                    0,
                    e[0]
                ], d = [
                    [
                        e[0],
                        0
                    ],
                    [
                        0,
                        0
                    ]
                ], f = [], p = A[1] / (r.count() - 1), g = 0, v = Math.round(r.count() / e[0]);
                r.each([
                    o
                ], function(t, e) {
                    if (v > 0 && e % v) g += p;
                    else {
                        var n = null == t || isNaN(t) || "" === t, i = n ? 0 : h(t, s, u, !0);
                        n && !c && e ? (d.push([
                            d[d.length - 1][0],
                            0
                        ]), f.push([
                            f[f.length - 1][0],
                            0
                        ])) : !n && c && (d.push([
                            g,
                            0
                        ]), f.push([
                            g,
                            0
                        ]));
                        d.push([
                            g,
                            i
                        ]);
                        f.push([
                            g,
                            i
                        ]);
                        g += p;
                        c = n;
                    }
                });
                var m = this.dataZoomModel;
                this._displayables.barGroup.add(new a.Polygon({
                    shape: {
                        points: d
                    },
                    style: i.defaults({
                        fill: m.get("dataBackgroundColor")
                    }, m.getModel("dataBackground.areaStyle").getAreaStyle()),
                    silent: !0,
                    z2: -20
                }));
                this._displayables.barGroup.add(new a.Polyline({
                    shape: {
                        points: f
                    },
                    style: m.getModel("dataBackground.lineStyle").getLineStyle(),
                    silent: !0,
                    z2: -19
                }));
            }
        }
    },
    _prepareDataShadowInfo: function() {
        var t = this.dataZoomModel, e = t.get("showDataShadow");
        if (!1 !== e) {
            var n, r = this.ecModel;
            return t.eachTargetAxis(function(a, o) {
                var s = t.getAxisProxy(a.name, o).getTargetSeriesModels();
                i.each(s, function(t) {
                    if (!(n || !0 !== e && i.indexOf(m, t.get("type")) < 0)) {
                        var s, l = r.getComponent(a.axis, o).axis, c = {
                            x: "y",
                            y: "x",
                            radius: "angle",
                            angle: "radius"
                        }[a.name], u = t.coordinateSystem;
                        null != c && u.getOtherAxis && (s = u.getOtherAxis(l).inverse);
                        c = t.getData().mapDimension(c);
                        n = {
                            thisAxis: l,
                            series: t,
                            thisDim: a.name,
                            otherDim: c,
                            otherAxisInverse: s
                        };
                    }
                }, this);
            }, this), n;
        }
    },
    _renderHandle: function() {
        var t = this._displayables, e = t.handles = [], n = t.handleLabels = [], i = this._displayables.barGroup, r = this._size, o = this.dataZoomModel;
        i.add(t.filler = new A({
            draggable: !0,
            cursor: w(this._orient),
            drift: f(this._onDragMove, this, "all"),
            ondragstart: f(this._showDataInfo, this, !0),
            ondragend: f(this._onDragEnd, this),
            onmouseover: f(this._showDataInfo, this, !0),
            onmouseout: f(this._showDataInfo, this, !1),
            style: {
                fill: o.get("fillerColor"),
                textPosition: "inside"
            }
        }));
        i.add(new A({
            silent: !0,
            subPixelOptimize: !0,
            shape: {
                x: 0,
                y: 0,
                width: r[0],
                height: r[1]
            },
            style: {
                stroke: o.get("dataBackgroundColor") || o.get("borderColor"),
                lineWidth: 1,
                fill: "rgba(0,0,0,0)"
            }
        }));
        p([
            0,
            1
        ], function(t) {
            var r = a.createIcon(o.get("handleIcon"), {
                cursor: w(this._orient),
                draggable: !0,
                drift: f(this._onDragMove, this, t),
                ondragend: f(this._onDragEnd, this),
                onmouseover: f(this._showDataInfo, this, !0),
                onmouseout: f(this._showDataInfo, this, !1)
            }, {
                x: -1,
                y: 0,
                width: 2,
                height: 2
            }), s = r.getBoundingRect();
            this._handleHeight = l.parsePercent(o.get("handleSize"), this._size[1]);
            this._handleWidth = s.width / s.height * this._handleHeight;
            r.setStyle(o.getModel("handleStyle").getItemStyle());
            var c = o.get("handleColor");
            null != c && (r.style.fill = c);
            i.add(e[t] = r);
            var u = o.textStyleModel;
            this.group.add(n[t] = new a.Text({
                silent: !0,
                invisible: !0,
                style: {
                    x: 0,
                    y: 0,
                    text: "",
                    textVerticalAlign: "middle",
                    textAlign: "center",
                    textFill: u.getTextColor(),
                    textFont: u.getFont()
                },
                z2: 10
            }));
        }, this);
    },
    _resetInterval: function() {
        var t = this._range = this.dataZoomModel.getPercentRange(), e = this._getViewExtent();
        this._handleEnds = [
            h(t[0], [
                0,
                100
            ], e, !0),
            h(t[1], [
                0,
                100
            ], e, !0)
        ];
    },
    _updateInterval: function(t, e) {
        var n = this.dataZoomModel, i = this._handleEnds, r = this._getViewExtent(), a = n.findRepresentativeAxisProxy().getMinMaxSpan(), o = [
            0,
            100
        ];
        u(e, i, r, n.get("zoomLock") ? "all" : t, null != a.minSpan ? h(a.minSpan, o, r, !0) : null, null != a.maxSpan ? h(a.maxSpan, o, r, !0) : null);
        var s = this._range, l = this._range = d([
            h(i[0], r, o, !0),
            h(i[1], r, o, !0)
        ]);
        return !s || s[0] !== l[0] || s[1] !== l[1];
    },
    _updateView: function(t) {
        var e = this._displayables, n = this._handleEnds, i = d(n.slice()), r = this._size;
        p([
            0,
            1
        ], function(t) {
            var i = e.handles[t], a = this._handleHeight;
            i.attr({
                scale: [
                    a / 2,
                    a / 2
                ],
                position: [
                    n[t],
                    r[1] / 2 - a / 2
                ]
            });
        }, this);
        e.filler.setShape({
            x: i[0],
            y: 0,
            width: i[1] - i[0],
            height: r[1]
        });
        this._updateDataInfo(t);
    },
    _updateDataInfo: function(t) {
        var e = this.dataZoomModel, n = this._displayables, i = n.handleLabels, r = this._orient, o = [
            "",
            ""
        ];
        if (e.get("showDetail")) {
            var s = e.findRepresentativeAxisProxy();
            if (s) {
                var l = s.getAxisModel().axis, c = this._range, u = t ? s.calculateDataWindow({
                    start: c[0],
                    end: c[1]
                }).valueWindow : s.getDataValueWindow();
                o = [
                    this._formatLabel(u[0], l),
                    this._formatLabel(u[1], l)
                ];
            }
        }
        var A = d(this._handleEnds.slice());
        function h(t) {
            var e = a.getTransform(n.handles[t].parent, this.group), s = a.transformDirection(0 === t ? "right" : "left", e), l = this._handleWidth / 2 + 5, c = a.applyTransform([
                A[t] + (0 === t ? -l : l),
                this._size[1] / 2
            ], e);
            i[t].setStyle({
                x: c[0],
                y: c[1],
                textVerticalAlign: r === g ? "middle" : s,
                textAlign: r === g ? s : "center",
                text: o[t]
            });
        }
        h.call(this, 0);
        h.call(this, 1);
    },
    _formatLabel: function(t, e) {
        var n = this.dataZoomModel, r = n.get("labelFormatter"), a = n.get("labelPrecision");
        null != a && "auto" !== a || (a = e.getPixelPrecision());
        var o = null == t || isNaN(t) ? "" : "category" === e.type || "time" === e.type ? e.scale.getLabel(Math.round(t)) : t.toFixed(Math.min(a, 20));
        return i.isFunction(r) ? r(t, o) : i.isString(r) ? r.replace("{value}", o) : o;
    },
    _showDataInfo: function(t) {
        t = this._dragging || t;
        var e = this._displayables.handleLabels;
        e[0].attr("invisible", !t);
        e[1].attr("invisible", !t);
    },
    _onDragMove: function(t, e, n, i) {
        this._dragging = !0;
        r.stop(i.event);
        var o = this._displayables.barGroup.getLocalTransform(), s = a.applyTransform([
            e,
            n
        ], o, !0), l = this._updateInterval(t, s[0]), c = this.dataZoomModel.get("realtime");
        this._updateView(!c);
        l && c && this._dispatchZoomAction();
    },
    _onDragEnd: function() {
        this._dragging = !1;
        this._showDataInfo(!1);
        !this.dataZoomModel.get("realtime") && this._dispatchZoomAction();
    },
    _onClickPanelClick: function(t) {
        var e = this._size, n = this._displayables.barGroup.transformCoordToLocal(t.offsetX, t.offsetY);
        if (!(n[0] < 0 || n[0] > e[0] || n[1] < 0 || n[1] > e[1])) {
            var i = this._handleEnds, r = (i[0] + i[1]) / 2, a = this._updateInterval("all", n[0] - r);
            this._updateView();
            a && this._dispatchZoomAction();
        }
    },
    _dispatchZoomAction: function() {
        var t = this._range;
        this.api.dispatchAction({
            type: "dataZoom",
            from: this.uid,
            dataZoomId: this.dataZoomModel.id,
            start: t[0],
            end: t[1]
        });
    },
    _findCoordRect: function() {
        var t;
        if (p(this.getTargetCoordInfo(), function(e) {
            if (!t && e.length) {
                var n = e[0].model.coordinateSystem;
                t = n.getRect && n.getRect();
            }
        }), !t) {
            var e = this.api.getWidth(), n = this.api.getHeight();
            t = {
                x: .2 * e,
                y: .2 * n,
                width: .6 * e,
                height: .6 * n
            };
        }
        return t;
    }
});
function w(t) {
    return "vertical" === t ? "ns-resize" : "ew-resize";
}
var b = y;
module.exports = b;
