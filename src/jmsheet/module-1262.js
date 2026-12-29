var i = require("./module-3.js"), r = require("./module-66.js"), a = require("./module-90.js"), o = require("./module-32.js"), s = require("./module-61.js"), l = require("./module-1263.js"), c = require("./module-1264.js"), u = require("./module-105.js").createSymbol, A = require("./module-110.js"), h = require("./module-38.js"), d = require("./module-62.js").encodeHTML, f = i.bind, p = i.each, g = Math.PI, v = l.extend({
    type: "timeline.slider",
    init: function(t, e) {
        this.api = e;
        this._axis;
        this._viewRect;
        this._timer;
        this._currentPointer;
        this._mainGroup;
        this._labelGroup;
    },
    render: function(t, e, n, i) {
        if (this.model = t, this.api = n, this.ecModel = e, this.group.removeAll(), t.get("show", !0)) {
            var r = this._layout(t, n), a = this._createGroup("mainGroup"), o = this._createGroup("labelGroup"), s = this._axis = this._createAxis(r, t);
            t.formatTooltip = function(t) {
                return d(s.scale.getLabel(t));
            };
            p([
                "AxisLine",
                "AxisTick",
                "Control",
                "CurrentPointer"
            ], function(e) {
                this["_render" + e](r, a, s, t);
            }, this);
            this._renderAxisLabel(r, o, s, t);
            this._position(r, t);
        }
        this._doPlayStop();
    },
    remove: function() {
        this._clearTimer();
        this.group.removeAll();
    },
    dispose: function() {
        this._clearTimer();
    },
    _layout: function(t, e) {
        var n = t.get("label.position"), i = t.get("orient"), r = function(t, e) {
            return s.getLayoutRect(t.getBoxLayoutParams(), {
                width: e.getWidth(),
                height: e.getHeight()
            }, t.get("padding"));
        }(t, e);
        null == n || "auto" === n ? n = "horizontal" === i ? r.y + r.height / 2 < e.getHeight() / 2 ? "-" : "+" : r.x + r.width / 2 < e.getWidth() / 2 ? "+" : "-" : isNaN(n) && (n = ({
            horizontal: {
                top: "-",
                bottom: "+"
            },
            vertical: {
                left: "-",
                right: "+"
            }
        })[i][n]);
        var a, o, l, c, u = {
            horizontal: "center",
            vertical: n >= 0 || "+" === n ? "left" : "right"
        }, A = {
            horizontal: n >= 0 || "+" === n ? "top" : "bottom",
            vertical: "middle"
        }, h = {
            horizontal: 0,
            vertical: g / 2
        }, d = "vertical" === i ? r.height : r.width, f = t.getModel("controlStyle"), p = f.get("show", !0), v = p ? f.get("itemSize") : 0, m = p ? f.get("itemGap") : 0, y = v + m, w = t.get("label.rotate") || 0;
        w = w * g / 180;
        var b = f.get("position", !0), x = p && f.get("showPlayBtn", !0), B = p && f.get("showPrevBtn", !0), C = p && f.get("showNextBtn", !0), _ = 0, S = d;
        return "left" === b || "bottom" === b ? (x && (a = [
            0,
            0
        ], _ += y), B && (o = [
            _,
            0
        ], _ += y), C && (l = [
            S - v,
            0
        ], S -= y)) : (x && (a = [
            S - v,
            0
        ], S -= y), B && (o = [
            0,
            0
        ], _ += y), C && (l = [
            S - v,
            0
        ], S -= y)), c = [
            _,
            S
        ], t.get("inverse") && c.reverse(), {
            viewRect: r,
            mainLength: d,
            orient: i,
            rotation: h[i],
            labelRotation: w,
            labelPosOpt: n,
            labelAlign: t.get("label.align") || u[i],
            labelBaseline: t.get("label.verticalAlign") || t.get("label.baseline") || A[i],
            playPosition: a,
            prevBtnPosition: o,
            nextBtnPosition: l,
            axisExtent: c,
            controlSize: v,
            controlGap: m
        };
    },
    _position: function(t, e) {
        var n = this._mainGroup, i = this._labelGroup, r = t.viewRect;
        if ("vertical" === t.orient) {
            var o = a.create(), s = r.x, l = r.y + r.height;
            a.translate(o, o, [
                -s,
                -l
            ]);
            a.rotate(o, o, -g / 2);
            a.translate(o, o, [
                s,
                l
            ]);
            (r = r.clone()).applyTransform(o);
        }
        var c = m(r), u = m(n.getBoundingRect()), A = m(i.getBoundingRect()), h = n.position, d = i.position;
        d[0] = h[0] = c[0][0];
        var f, p = t.labelPosOpt;
        isNaN(p) ? (y(h, u, c, 1, f = "+" === p ? 0 : 1), y(d, A, c, 1, 1 - f)) : (y(h, u, c, 1, f = p >= 0 ? 0 : 1), d[1] = h[1] + p);
        function v(t) {
            var e = t.position;
            t.origin = [
                c[0][0] - e[0],
                c[1][0] - e[1]
            ];
        }
        function m(t) {
            return [
                [
                    t.x,
                    t.x + t.width
                ],
                [
                    t.y,
                    t.y + t.height
                ]
            ];
        }
        function y(t, e, n, i, r) {
            t[i] += n[i][r] - e[i][r];
        }
        n.attr("position", h);
        i.attr("position", d);
        n.rotation = i.rotation = t.rotation;
        v(n);
        v(i);
    },
    _createAxis: function(t, e) {
        var n = e.getData(), i = e.get("axisType"), r = A.createScaleByModel(e, i);
        r.getTicks = function() {
            return n.mapArray([
                "value"
            ], function(t) {
                return t;
            });
        };
        var a = n.getDataExtent("value");
        r.setExtent(a[0], a[1]);
        r.niceTicks();
        var o = new c("value", r, t.axisExtent, i);
        return o.model = e, o;
    },
    _createGroup: function(t) {
        var e = this["_" + t] = new o.Group;
        return this.group.add(e), e;
    },
    _renderAxisLine: function(t, e, n, r) {
        var a = n.getExtent();
        r.get("lineStyle.show") && e.add(new o.Line({
            shape: {
                x1: a[0],
                y1: 0,
                x2: a[1],
                y2: 0
            },
            style: i.extend({
                lineCap: "round"
            }, r.getModel("lineStyle").getLineStyle()),
            silent: !0,
            z2: 1
        }));
    },
    _renderAxisTick: function(t, e, n, i) {
        var r = i.getData(), a = n.scale.getTicks();
        p(a, function(t) {
            var a = n.dataToCoord(t), s = r.getItemModel(t), l = s.getModel("itemStyle"), c = s.getModel("emphasis.itemStyle"), u = {
                position: [
                    a,
                    0
                ],
                onclick: f(this._changeTimeline, this, t)
            }, A = m(s, l, e, u);
            o.setHoverStyle(A, c.getItemStyle());
            s.get("tooltip") ? (A.dataIndex = t, A.dataModel = i) : A.dataIndex = A.dataModel = null;
        }, this);
    },
    _renderAxisLabel: function(t, e, n, i) {
        if (n.getLabelModel().get("show")) {
            var r = i.getData(), a = n.getViewLabels();
            p(a, function(i) {
                var a = i.tickValue, s = r.getItemModel(a), l = s.getModel("label"), c = s.getModel("emphasis.label"), u = n.dataToCoord(i.tickValue), A = new o.Text({
                    position: [
                        u,
                        0
                    ],
                    rotation: t.labelRotation - t.rotation,
                    onclick: f(this._changeTimeline, this, a),
                    silent: !1
                });
                o.setTextStyle(A.style, l, {
                    text: i.formattedLabel,
                    textAlign: t.labelAlign,
                    textVerticalAlign: t.labelBaseline
                });
                e.add(A);
                o.setHoverStyle(A, o.setTextStyle({}, c));
            }, this);
        }
    },
    _renderControl: function(t, e, n, i) {
        var a = t.controlSize, s = t.rotation, l = i.getModel("controlStyle").getItemStyle(), c = i.getModel("emphasis.controlStyle").getItemStyle(), u = [
            0,
            -a / 2,
            a,
            a
        ], A = i.getPlayState(), h = i.get("inverse", !0);
        function d(t, n, A, h) {
            if (t) {
                var d = function(t, e, n, i) {
                    var a = i.style, s = o.createIcon(t.get(e), i || {}, new r(n[0], n[1], n[2], n[3]));
                    a && s.setStyle(a);
                    return s;
                }(i, n, u, {
                    position: t,
                    origin: [
                        a / 2,
                        0
                    ],
                    rotation: h ? -s : 0,
                    rectHover: !0,
                    style: l,
                    onclick: A
                });
                e.add(d);
                o.setHoverStyle(d, c);
            }
        }
        d(t.nextBtnPosition, "controlStyle.nextIcon", f(this._changeTimeline, this, h ? "-" : "+"));
        d(t.prevBtnPosition, "controlStyle.prevIcon", f(this._changeTimeline, this, h ? "+" : "-"));
        d(t.playPosition, "controlStyle." + (A ? "stopIcon" : "playIcon"), f(this._handlePlayClick, this, !A), !0);
    },
    _renderCurrentPointer: function(t, e, n, i) {
        var r = i.getData(), a = i.getCurrentIndex(), o = r.getItemModel(a).getModel("checkpointStyle"), s = this, l = {
            onCreate: function(t) {
                t.draggable = !0;
                t.drift = f(s._handlePointerDrag, s);
                t.ondragend = f(s._handlePointerDragend, s);
                y(t, a, n, i, !0);
            },
            onUpdate: function(t) {
                y(t, a, n, i);
            }
        };
        this._currentPointer = m(o, o, this._mainGroup, {}, this._currentPointer, l);
    },
    _handlePlayClick: function(t) {
        this._clearTimer();
        this.api.dispatchAction({
            type: "timelinePlayChange",
            playState: t,
            from: this.uid
        });
    },
    _handlePointerDrag: function(t, e, n) {
        this._clearTimer();
        this._pointerChangeTimeline([
            n.offsetX,
            n.offsetY
        ]);
    },
    _handlePointerDragend: function(t) {
        this._pointerChangeTimeline([
            t.offsetX,
            t.offsetY
        ], !0);
    },
    _pointerChangeTimeline: function(t, e) {
        var n = this._toAxisCoord(t)[0], i = this._axis, r = h.asc(i.getExtent().slice());
        n > r[1] && (n = r[1]);
        n < r[0] && (n = r[0]);
        this._currentPointer.position[0] = n;
        this._currentPointer.dirty();
        var a = this._findNearestTick(n), o = this.model;
        (e || a !== o.getCurrentIndex() && o.get("realtime")) && this._changeTimeline(a);
    },
    _doPlayStop: function() {
        this._clearTimer();
        this.model.getPlayState() && (this._timer = setTimeout(f(function() {
            var t = this.model;
            this._changeTimeline(t.getCurrentIndex() + (t.get("rewind", !0) ? -1 : 1));
        }, this), this.model.get("playInterval")));
    },
    _toAxisCoord: function(t) {
        var e = this._mainGroup.getLocalTransform();
        return o.applyTransform(t, e, !0);
    },
    _findNearestTick: function(t) {
        var e, n = this.model.getData(), i = 1 / 0, r = this._axis;
        return n.each([
            "value"
        ], function(n, a) {
            var o = r.dataToCoord(n), s = Math.abs(o - t);
            s < i && (i = s, e = a);
        }), e;
    },
    _clearTimer: function() {
        this._timer && (clearTimeout(this._timer), this._timer = null);
    },
    _changeTimeline: function(t) {
        var e = this.model.getCurrentIndex();
        "+" === t ? t = e + 1 : "-" === t && (t = e - 1);
        this.api.dispatchAction({
            type: "timelineChange",
            currentIndex: t,
            from: this.uid
        });
    }
});
function m(t, e, n, r, a, o) {
    var s = e.get("color");
    if (a) a.setColor(s), n.add(a), o && o.onUpdate(a);
    else {
        var l = t.get("symbol");
        (a = u(l, -1, -1, 2, 2, s)).setStyle("strokeNoScale", !0);
        n.add(a);
        o && o.onCreate(a);
    }
    var c = e.getItemStyle([
        "color",
        "symbol",
        "symbolSize"
    ]);
    a.setStyle(c);
    r = i.merge({
        rectHover: !0,
        z2: 100
    }, r, !0);
    var A = t.get("symbolSize");
    (A = A instanceof Array ? A.slice() : [
        +A,
        +A
    ])[0] /= 2;
    A[1] /= 2;
    r.scale = A;
    var d = t.get("symbolOffset");
    if (d) {
        var f = r.position = r.position || [
            0,
            0
        ];
        f[0] += h.parsePercent(d[0], A[0]);
        f[1] += h.parsePercent(d[1], A[1]);
    }
    var p = t.get("symbolRotate");
    return r.rotation = (p || 0) * Math.PI / 180 || 0, a.attr(r), a.updateTransform(), a;
}
function y(t, e, n, i, r) {
    if (!t.dragging) {
        var a = i.getModel("checkpointStyle"), o = n.dataToCoord(i.getData().get([
            "value"
        ], e));
        r || !a.get("animation", !0) ? t.attr({
            position: [
                o,
                0
            ]
        }) : (t.stopAnimation(!0), t.animateTo({
            position: [
                o,
                0
            ]
        }, a.get("animationDuration", !0), a.get("animationEasing", !0)));
    }
}
module.exports = v;
