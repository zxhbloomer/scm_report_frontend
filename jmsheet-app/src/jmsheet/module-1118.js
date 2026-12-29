var i = require("./module-23.js"), r = require("./module-3.js"), a = require("./module-239.js"), o = require("./module-368.js"), s = require("./module-245.js"), l = require("./module-363.js"), c = require("./module-296.js").onIrrelevantElement, u = require("./module-32.js"), A = require("./module-1120.js"), h = require("./module-370.js").getNodeGlobalScale, d = "__focusNodeAdjacency", f = "__unfocusNodeAdjacency", p = [
    "itemStyle",
    "opacity"
], g = [
    "lineStyle",
    "opacity"
];
function v(t, e) {
    var n = t.getVisual("opacity");
    return null != n ? n : t.getModel().get(e);
}
function m(t, e, n) {
    var i = t.getGraphicEl(), r = v(t, e);
    null != n && (null == r && (r = 1), r *= n);
    i.downplay && i.downplay();
    i.traverse(function(t) {
        if (!t.isGroup) {
            var e = t.lineLabelOriginalOpacity;
            null != e && null == n || (e = r);
            t.setStyle("opacity", e);
        }
    });
}
function y(t, e) {
    var n = v(t, e), i = t.getGraphicEl();
    i.traverse(function(t) {
        !t.isGroup && t.setStyle("opacity", n);
    });
    i.highlight && i.highlight();
}
var w = i.extendChartView({
    type: "graph",
    init: function(t, e) {
        var n = new a, i = new o, r = this.group;
        this._controller = new s(e.getZr());
        this._controllerHost = {
            target: r
        };
        r.add(n.group);
        r.add(i.group);
        this._symbolDraw = n;
        this._lineDraw = i;
        this._firstRender = !0;
    },
    render: function(t, e, n) {
        var i = this, r = t.coordinateSystem;
        this._model = t;
        var a = this._symbolDraw, o = this._lineDraw, s = this.group;
        if ("view" === r.type) {
            var l = {
                position: r.position,
                scale: r.scale
            };
            this._firstRender ? s.attr(l) : u.updateProps(s, l, t);
        }
        A(t.getGraph(), h(t));
        var c = t.getData();
        a.updateData(c);
        var p = t.getEdgeData();
        o.updateData(p);
        this._updateNodeAndLinkScale();
        this._updateController(t, e, n);
        clearTimeout(this._layoutTimeout);
        var g = t.forceLayout, v = t.get("force.layoutAnimation");
        g && this._startForceLayoutIteration(g, v);
        c.eachItemGraphicEl(function(e, r) {
            var a = c.getItemModel(r);
            e.off("drag").off("dragend");
            var o = a.get("draggable");
            o && e.on("drag", function() {
                g && (g.warmUp(), !this._layouting && this._startForceLayoutIteration(g, v), g.setFixed(r), c.setItemLayout(r, e.position));
            }, this).on("dragend", function() {
                g && g.setUnfixed(r);
            }, this);
            e.setDraggable(o && g);
            e[d] && e.off("mouseover", e[d]);
            e[f] && e.off("mouseout", e[f]);
            a.get("focusNodeAdjacency") && (e.on("mouseover", e[d] = function() {
                i._clearTimer();
                n.dispatchAction({
                    type: "focusNodeAdjacency",
                    seriesId: t.id,
                    dataIndex: e.dataIndex
                });
            }), e.on("mouseout", e[f] = function() {
                i._dispatchUnfocus(n);
            }));
        }, this);
        c.graph.eachEdge(function(e) {
            var r = e.getGraphicEl();
            r[d] && r.off("mouseover", r[d]);
            r[f] && r.off("mouseout", r[f]);
            e.getModel().get("focusNodeAdjacency") && (r.on("mouseover", r[d] = function() {
                i._clearTimer();
                n.dispatchAction({
                    type: "focusNodeAdjacency",
                    seriesId: t.id,
                    edgeDataIndex: e.dataIndex
                });
            }), r.on("mouseout", r[f] = function() {
                i._dispatchUnfocus(n);
            }));
        });
        var m = "circular" === t.get("layout") && t.get("circular.rotateLabel"), y = c.getLayout("cx"), w = c.getLayout("cy");
        c.eachItemGraphicEl(function(t, e) {
            var n = c.getItemModel(e).get("label.rotate") || 0, i = t.getSymbolPath();
            if (m) {
                var r = c.getItemLayout(e), a = Math.atan2(r[1] - w, r[0] - y);
                a < 0 && (a = 2 * Math.PI + a);
                var o = r[0] < y;
                o && (a -= Math.PI);
                var s = o ? "left" : "right";
                u.modifyLabelStyle(i, {
                    textRotation: -a,
                    textPosition: s,
                    textOrigin: "center"
                }, {
                    textPosition: s
                });
            } else u.modifyLabelStyle(i, {
                textRotation: n *= Math.PI / 180
            });
        });
        this._firstRender = !1;
    },
    dispose: function() {
        this._controller && this._controller.dispose();
        this._controllerHost = {};
        this._clearTimer();
    },
    _dispatchUnfocus: function(t, e) {
        var n = this;
        this._clearTimer();
        this._unfocusDelayTimer = setTimeout(function() {
            n._unfocusDelayTimer = null;
            t.dispatchAction({
                type: "unfocusNodeAdjacency",
                seriesId: n._model.id
            });
        }, 500);
    },
    _clearTimer: function() {
        this._unfocusDelayTimer && (clearTimeout(this._unfocusDelayTimer), this._unfocusDelayTimer = null);
    },
    focusNodeAdjacency: function(t, e, n, i) {
        var a = t.getData().graph, o = i.dataIndex, s = i.edgeDataIndex, l = a.getNodeByIndex(o), c = a.getEdgeByIndex(s);
        (l || c) && (a.eachNode(function(t) {
            m(t, p, .1);
        }), a.eachEdge(function(t) {
            m(t, g, .1);
        }), l && (y(l, p), r.each(l.edges, function(t) {
            t.dataIndex < 0 || (y(t, g), y(t.node1, p), y(t.node2, p));
        })), c && (y(c, g), y(c.node1, p), y(c.node2, p)));
    },
    unfocusNodeAdjacency: function(t, e, n, i) {
        var r = t.getData().graph;
        r.eachNode(function(t) {
            m(t, p);
        });
        r.eachEdge(function(t) {
            m(t, g);
        });
    },
    _startForceLayoutIteration: function(t, e) {
        var n = this;
        !function i() {
            t.step(function(t) {
                n.updateLayout(n._model);
                (n._layouting = !t) && (e ? n._layoutTimeout = setTimeout(i, 16) : i());
            });
        }();
    },
    _updateController: function(t, e, n) {
        var i = this._controller, r = this._controllerHost, a = this.group;
        i.setPointerChecker(function(e, i, r) {
            var o = a.getBoundingRect();
            return o.applyTransform(a.transform), o.contain(i, r) && !c(e, n, t);
        });
        "view" === t.coordinateSystem.type ? (i.enable(t.get("roam")), r.zoomLimit = t.get("scaleLimit"), r.zoom = t.coordinateSystem.getZoom(), i.off("pan").off("zoom").on("pan", function(e) {
            l.updateViewOnPan(r, e.dx, e.dy);
            n.dispatchAction({
                seriesId: t.id,
                type: "graphRoam",
                dx: e.dx,
                dy: e.dy
            });
        }).on("zoom", function(e) {
            l.updateViewOnZoom(r, e.scale, e.originX, e.originY);
            n.dispatchAction({
                seriesId: t.id,
                type: "graphRoam",
                zoom: e.scale,
                originX: e.originX,
                originY: e.originY
            });
            this._updateNodeAndLinkScale();
            A(t.getGraph(), h(t));
            this._lineDraw.updateLayout();
        }, this)) : i.disable();
    },
    _updateNodeAndLinkScale: function() {
        var t = this._model, e = t.getData(), n = h(t), i = [
            n,
            n
        ];
        e.eachItemGraphicEl(function(t, e) {
            t.attr("scale", i);
        });
    },
    updateLayout: function(t) {
        A(t.getGraph(), h(t));
        this._symbolDraw.updateLayout();
        this._lineDraw.updateLayout();
    },
    remove: function(t, e) {
        this._symbolDraw && this._symbolDraw.remove();
        this._lineDraw && this._lineDraw.remove();
    }
});
module.exports = w;
