var i = require("./module-32.js"), r = require("./module-23.js"), a = require("./module-3.js"), o = [
    "itemStyle",
    "opacity"
], s = [
    "emphasis",
    "itemStyle",
    "opacity"
], l = [
    "lineStyle",
    "opacity"
], c = [
    "emphasis",
    "lineStyle",
    "opacity"
];
function u(t, e) {
    return t.getVisual("opacity") || t.getModel().get(e);
}
function A(t, e, n) {
    var i = t.getGraphicEl(), r = u(t, e);
    null != n && (null == r && (r = 1), r *= n);
    i.downplay && i.downplay();
    i.traverse(function(t) {
        "group" !== t.type && t.setStyle("opacity", r);
    });
}
function h(t, e) {
    var n = u(t, e), i = t.getGraphicEl();
    i.traverse(function(t) {
        "group" !== t.type && t.setStyle("opacity", n);
    });
    i.highlight && i.highlight();
}
var d = i.extendShape({
    shape: {
        x1: 0,
        y1: 0,
        x2: 0,
        y2: 0,
        cpx1: 0,
        cpy1: 0,
        cpx2: 0,
        cpy2: 0,
        extent: 0,
        orient: ""
    },
    buildPath: function(t, e) {
        var n = e.extent;
        t.moveTo(e.x1, e.y1);
        t.bezierCurveTo(e.cpx1, e.cpy1, e.cpx2, e.cpy2, e.x2, e.y2);
        "vertical" === e.orient ? (t.lineTo(e.x2 + n, e.y2), t.bezierCurveTo(e.cpx2 + n, e.cpy2, e.cpx1 + n, e.cpy1, e.x1 + n, e.y1)) : (t.lineTo(e.x2, e.y2 + n), t.bezierCurveTo(e.cpx2, e.cpy2 + n, e.cpx1, e.cpy1 + n, e.x1, e.y1 + n));
        t.closePath();
    },
    highlight: function() {
        this.trigger("emphasis");
    },
    downplay: function() {
        this.trigger("normal");
    }
}), f = r.extendChartView({
    type: "sankey",
    _model: null,
    _focusAdjacencyDisabled: !1,
    render: function(t, e, n) {
        var r = this, a = t.getGraph(), o = this.group, s = t.layoutInfo, l = s.width, c = s.height, u = t.getData(), A = t.getData("edge"), h = t.get("orient");
        this._model = t;
        o.removeAll();
        o.attr("position", [
            s.x,
            s.y
        ]);
        a.eachEdge(function(e) {
            var n = new d;
            n.dataIndex = e.dataIndex;
            n.seriesIndex = t.seriesIndex;
            n.dataType = "edge";
            var r, a, s, u, f, p, g, v, m = e.getModel("lineStyle"), y = m.get("curveness"), w = e.node1.getLayout(), b = e.node1.getModel(), x = b.get("localX"), B = b.get("localY"), C = e.node2.getLayout(), _ = e.node2.getModel(), S = _.get("localX"), k = _.get("localY"), I = e.getLayout();
            switch(n.shape.extent = Math.max(1, I.dy), n.shape.orient = h, "vertical" === h ? (r = (null != x ? x * l : w.x) + I.sy, a = (null != B ? B * c : w.y) + w.dy, s = (null != S ? S * l : C.x) + I.ty, f = r, p = a * (1 - y) + (u = null != k ? k * c : C.y) * y, g = s, v = a * y + u * (1 - y)) : (r = (null != x ? x * l : w.x) + w.dx, a = (null != B ? B * c : w.y) + I.sy, f = r * (1 - y) + (s = null != S ? S * l : C.x) * y, p = a, g = r * y + s * (1 - y), v = u = (null != k ? k * c : C.y) + I.ty), n.setShape({
                x1: r,
                y1: a,
                x2: s,
                y2: u,
                cpx1: f,
                cpy1: p,
                cpx2: g,
                cpy2: v
            }), n.setStyle(m.getItemStyle()), n.style.fill){
                case "source":
                    n.style.fill = e.node1.getVisual("color");
                    break;
                case "target":
                    n.style.fill = e.node2.getVisual("color");
            }
            i.setHoverStyle(n, e.getModel("emphasis.lineStyle").getItemStyle());
            o.add(n);
            A.setItemGraphicEl(e.dataIndex, n);
        });
        a.eachNode(function(e) {
            var n = e.getLayout(), r = e.getModel(), a = r.get("localX"), s = r.get("localY"), A = r.getModel("label"), h = r.getModel("emphasis.label"), d = new i.Rect({
                shape: {
                    x: null != a ? a * l : n.x,
                    y: null != s ? s * c : n.y,
                    width: n.dx,
                    height: n.dy
                },
                style: r.getModel("itemStyle").getItemStyle()
            }), f = e.getModel("emphasis.itemStyle").getItemStyle();
            i.setLabelStyle(d.style, f, A, h, {
                labelFetcher: t,
                labelDataIndex: e.dataIndex,
                defaultText: e.id,
                isRectText: !0
            });
            d.setStyle("fill", e.getVisual("color"));
            i.setHoverStyle(d, f);
            o.add(d);
            u.setItemGraphicEl(e.dataIndex, d);
            d.dataType = "node";
        });
        u.eachItemGraphicEl(function(e, i) {
            var a = u.getItemModel(i);
            a.get("draggable") && (e.drift = function(e, a) {
                r._focusAdjacencyDisabled = !0;
                this.shape.x += e;
                this.shape.y += a;
                this.dirty();
                n.dispatchAction({
                    type: "dragNode",
                    seriesId: t.id,
                    dataIndex: u.getRawIndex(i),
                    localX: this.shape.x / l,
                    localY: this.shape.y / c
                });
            }, e.ondragend = function() {
                r._focusAdjacencyDisabled = !1;
            }, e.draggable = !0, e.cursor = "move");
            e.highlight = function() {
                this.trigger("emphasis");
            };
            e.downplay = function() {
                this.trigger("normal");
            };
            e.focusNodeAdjHandler && e.off("mouseover", e.focusNodeAdjHandler);
            e.unfocusNodeAdjHandler && e.off("mouseout", e.unfocusNodeAdjHandler);
            a.get("focusNodeAdjacency") && (e.on("mouseover", e.focusNodeAdjHandler = function() {
                r._focusAdjacencyDisabled || (r._clearTimer(), n.dispatchAction({
                    type: "focusNodeAdjacency",
                    seriesId: t.id,
                    dataIndex: e.dataIndex
                }));
            }), e.on("mouseout", e.unfocusNodeAdjHandler = function() {
                r._focusAdjacencyDisabled || r._dispatchUnfocus(n);
            }));
        });
        A.eachItemGraphicEl(function(e, i) {
            var a = A.getItemModel(i);
            e.focusNodeAdjHandler && e.off("mouseover", e.focusNodeAdjHandler);
            e.unfocusNodeAdjHandler && e.off("mouseout", e.unfocusNodeAdjHandler);
            a.get("focusNodeAdjacency") && (e.on("mouseover", e.focusNodeAdjHandler = function() {
                r._focusAdjacencyDisabled || (r._clearTimer(), n.dispatchAction({
                    type: "focusNodeAdjacency",
                    seriesId: t.id,
                    edgeDataIndex: e.dataIndex
                }));
            }), e.on("mouseout", e.unfocusNodeAdjHandler = function() {
                r._focusAdjacencyDisabled || r._dispatchUnfocus(n);
            }));
        });
        !this._data && t.get("animation") && o.setClipPath(function(t, e, n) {
            var r = new i.Rect({
                shape: {
                    x: t.x - 10,
                    y: t.y - 10,
                    width: 0,
                    height: t.height + 20
                }
            });
            return i.initProps(r, {
                shape: {
                    width: t.width + 20
                }
            }, e, n), r;
        }(o.getBoundingRect(), t, function() {
            o.removeClipPath();
        }));
        this._data = t.getData();
    },
    dispose: function() {
        this._clearTimer();
    },
    _dispatchUnfocus: function(t) {
        var e = this;
        this._clearTimer();
        this._unfocusDelayTimer = setTimeout(function() {
            e._unfocusDelayTimer = null;
            t.dispatchAction({
                type: "unfocusNodeAdjacency",
                seriesId: e._model.id
            });
        }, 500);
    },
    _clearTimer: function() {
        this._unfocusDelayTimer && (clearTimeout(this._unfocusDelayTimer), this._unfocusDelayTimer = null);
    },
    focusNodeAdjacency: function(t, e, n, i) {
        var r = t.getData(), u = r.graph, d = i.dataIndex, f = r.getItemModel(d), p = i.edgeDataIndex;
        if (null != d || null != p) {
            var g = u.getNodeByIndex(d), v = u.getEdgeByIndex(p);
            if (u.eachNode(function(t) {
                A(t, o, .1);
            }), u.eachEdge(function(t) {
                A(t, l, .1);
            }), g) {
                h(g, s);
                var m = f.get("focusNodeAdjacency");
                "outEdges" === m ? a.each(g.outEdges, function(t) {
                    t.dataIndex < 0 || (h(t, c), h(t.node2, s));
                }) : "inEdges" === m ? a.each(g.inEdges, function(t) {
                    t.dataIndex < 0 || (h(t, c), h(t.node1, s));
                }) : "allEdges" === m && a.each(g.edges, function(t) {
                    t.dataIndex < 0 || (h(t, c), t.node1 !== g && h(t.node1, s), t.node2 !== g && h(t.node2, s));
                });
            }
            v && (h(v, c), h(v.node1, s), h(v.node2, s));
        }
    },
    unfocusNodeAdjacency: function(t, e, n, i) {
        var r = t.getGraph();
        r.eachNode(function(t) {
            A(t, o);
        });
        r.eachEdge(function(t) {
            A(t, l);
        });
    }
});
module.exports = f;
