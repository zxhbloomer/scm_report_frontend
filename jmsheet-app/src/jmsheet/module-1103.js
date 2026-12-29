var i = require("./module-3.js"), r = require("./module-32.js"), a = require("./module-291.js"), o = require("./module-523.js").radialCoordinate, s = require("./module-23.js"), l = require("./module-234.js"), c = require("./module-366.js"), u = require("./module-363.js"), A = require("./module-245.js"), h = require("./module-296.js").onIrrelevantElement, d = (require("./module-51.js").__DEV__, require("./module-38.js").parsePercent), f = r.extendShape({
    shape: {
        parentPoint: [],
        childPoints: [],
        orient: "",
        forkPosition: ""
    },
    style: {
        stroke: "#000",
        fill: null
    },
    buildPath: function(t, e) {
        var n = e.childPoints, i = n.length, r = e.parentPoint, a = n[0], o = n[i - 1];
        if (1 === i) return t.moveTo(r[0], r[1]), void t.lineTo(a[0], a[1]);
        var s = e.orient, l = "TB" === s || "BT" === s ? 0 : 1, c = 1 - l, u = d(e.forkPosition, 1), A = [];
        A[l] = r[l];
        A[c] = r[c] + (o[c] - r[c]) * u;
        t.moveTo(r[0], r[1]);
        t.lineTo(A[0], A[1]);
        t.moveTo(a[0], a[1]);
        A[l] = a[l];
        t.lineTo(A[0], A[1]);
        A[l] = o[l];
        t.lineTo(A[0], A[1]);
        t.lineTo(o[0], o[1]);
        for(var h = 1; h < i - 1; h++){
            var f = n[h];
            t.moveTo(f[0], f[1]);
            A[l] = f[l];
            t.lineTo(A[0], A[1]);
        }
    }
}), p = s.extendChartView({
    type: "tree",
    init: function(t, e) {
        this._oldTree;
        this._mainGroup = new r.Group;
        this._controller = new A(e.getZr());
        this._controllerHost = {
            target: this.group
        };
        this.group.add(this._mainGroup);
    },
    render: function(t, e, n, i) {
        var r = t.getData(), a = t.layoutInfo, o = this._mainGroup, s = t.get("layout");
        "radial" === s ? o.attr("position", [
            a.x + a.width / 2,
            a.y + a.height / 2
        ]) : o.attr("position", [
            a.x,
            a.y
        ]);
        this._updateViewCoordSys(t, a, s);
        this._updateController(t, e, n);
        var l = this._data, c = {
            expandAndCollapse: t.get("expandAndCollapse"),
            layout: s,
            edgeShape: t.get("edgeShape"),
            edgeForkPosition: t.get("edgeForkPosition"),
            orient: t.getOrient(),
            curvature: t.get("lineStyle.curveness"),
            symbolRotate: t.get("symbolRotate"),
            symbolOffset: t.get("symbolOffset"),
            hoverAnimation: t.get("hoverAnimation"),
            useNameLabel: !0,
            fadeIn: !0
        };
        r.diff(l).add(function(e) {
            g(r, e) && m(r, e, null, o, t, c);
        }).update(function(e, n) {
            var i = l.getItemGraphicEl(n);
            g(r, e) ? m(r, e, i, o, t, c) : i && y(l, n, i, o, t, c);
        }).remove(function(e) {
            var n = l.getItemGraphicEl(e);
            n && y(l, e, n, o, t, c);
        }).execute();
        this._nodeScaleRatio = t.get("nodeScaleRatio");
        this._updateNodeAndLinkScale(t);
        !0 === c.expandAndCollapse && r.eachItemGraphicEl(function(e, i) {
            e.off("click").on("click", function() {
                n.dispatchAction({
                    type: "treeExpandAndCollapse",
                    seriesId: t.id,
                    dataIndex: i
                });
            });
        });
        this._data = r;
    },
    _updateViewCoordSys: function(t) {
        var e = t.getData(), n = [];
        e.each(function(t) {
            var i = e.getItemLayout(t);
            !i || isNaN(i.x) || isNaN(i.y) || n.push([
                +i.x,
                +i.y
            ]);
        });
        var i = [], r = [];
        l.fromPoints(n, i, r);
        var a = this._min, o = this._max;
        r[0] - i[0] == 0 && (i[0] = a ? a[0] : i[0] - 1, r[0] = o ? o[0] : r[0] + 1);
        r[1] - i[1] == 0 && (i[1] = a ? a[1] : i[1] - 1, r[1] = o ? o[1] : r[1] + 1);
        var s = t.coordinateSystem = new c;
        s.zoomLimit = t.get("scaleLimit");
        s.setBoundingRect(i[0], i[1], r[0] - i[0], r[1] - i[1]);
        s.setCenter(t.get("center"));
        s.setZoom(t.get("zoom"));
        this.group.attr({
            position: s.position,
            scale: s.scale
        });
        this._viewCoordSys = s;
        this._min = i;
        this._max = r;
    },
    _updateController: function(t, e, n) {
        var i = this._controller, r = this._controllerHost, a = this.group;
        i.setPointerChecker(function(e, i, r) {
            var o = a.getBoundingRect();
            return o.applyTransform(a.transform), o.contain(i, r) && !h(e, n, t);
        });
        i.enable(t.get("roam"));
        r.zoomLimit = t.get("scaleLimit");
        r.zoom = t.coordinateSystem.getZoom();
        i.off("pan").off("zoom").on("pan", function(e) {
            u.updateViewOnPan(r, e.dx, e.dy);
            n.dispatchAction({
                seriesId: t.id,
                type: "treeRoam",
                dx: e.dx,
                dy: e.dy
            });
        }, this).on("zoom", function(e) {
            u.updateViewOnZoom(r, e.scale, e.originX, e.originY);
            n.dispatchAction({
                seriesId: t.id,
                type: "treeRoam",
                zoom: e.scale,
                originX: e.originX,
                originY: e.originY
            });
            this._updateNodeAndLinkScale(t);
        }, this);
    },
    _updateNodeAndLinkScale: function(t) {
        var e = t.getData(), n = this._getNodeGlobalScale(t), i = [
            n,
            n
        ];
        e.eachItemGraphicEl(function(t, e) {
            t.attr("scale", i);
        });
    },
    _getNodeGlobalScale: function(t) {
        var e = t.coordinateSystem;
        if ("view" !== e.type) return 1;
        var n = this._nodeScaleRatio, i = e.scale, r = i && i[0] || 1;
        return ((e.getZoom() - 1) * n + 1) / r;
    },
    dispose: function() {
        this._controller && this._controller.dispose();
        this._controllerHost = {};
    },
    remove: function() {
        this._mainGroup.removeAll();
        this._data = null;
    }
});
function g(t, e) {
    var n = t.getItemLayout(e);
    return n && !isNaN(n.x) && !isNaN(n.y) && "none" !== t.getItemVisual(e, "symbol");
}
function v(t, e, n) {
    return n.itemModel = e, n.itemStyle = e.getModel("itemStyle").getItemStyle(), n.hoverItemStyle = e.getModel("emphasis.itemStyle").getItemStyle(), n.lineStyle = e.getModel("lineStyle").getLineStyle(), n.labelModel = e.getModel("label"), n.hoverLabelModel = e.getModel("emphasis.label"), !1 === t.isExpand && 0 !== t.children.length ? n.symbolInnerColor = n.itemStyle.fill : n.symbolInnerColor = "#fff", n;
}
function m(t, e, n, o, s, l) {
    var c = !n, u = t.tree.getNodeByDataIndex(e), A = u.getModel(), h = (l = v(u, A, l), t.tree.root), d = u.parentNode === h ? u : u.parentNode || u, p = t.getItemGraphicEl(d.dataIndex), g = d.getLayout(), m = p ? {
        x: p.position[0],
        y: p.position[1],
        rawX: p.__radialOldRawX,
        rawY: p.__radialOldRawY
    } : g, y = u.getLayout();
    c ? (n = new a(t, e, l)).attr("position", [
        m.x,
        m.y
    ]) : n.updateData(t, e, l);
    n.__radialOldRawX = n.__radialRawX;
    n.__radialOldRawY = n.__radialRawY;
    n.__radialRawX = y.rawX;
    n.__radialRawY = y.rawY;
    o.add(n);
    t.setItemGraphicEl(e, n);
    r.updateProps(n, {
        position: [
            y.x,
            y.y
        ]
    }, s);
    var b = n.getSymbolPath();
    if ("radial" === l.layout) {
        var x, B, C = h.children[0], _ = C.getLayout(), S = C.children.length;
        if (y.x === _.x && !0 === u.isExpand) {
            var k = {};
            k.x = (C.children[0].getLayout().x + C.children[S - 1].getLayout().x) / 2;
            k.y = (C.children[0].getLayout().y + C.children[S - 1].getLayout().y) / 2;
            (x = Math.atan2(k.y - _.y, k.x - _.x)) < 0 && (x = 2 * Math.PI + x);
            (B = k.x < _.x) && (x -= Math.PI);
        } else (x = Math.atan2(y.y - _.y, y.x - _.x)) < 0 && (x = 2 * Math.PI + x), 0 === u.children.length || 0 !== u.children.length && !1 === u.isExpand ? (B = y.x < _.x) && (x -= Math.PI) : (B = y.x > _.x) || (x -= Math.PI);
        var I = B ? "left" : "right", L = l.labelModel.get("rotate"), M = L * (Math.PI / 180);
        b.setStyle({
            textPosition: l.labelModel.get("position") || I,
            textRotation: null == L ? -x : M,
            textOrigin: "center",
            verticalAlign: "middle"
        });
    }
    !function(t, e, n, a, o, s, l, c, u) {
        var A = u.edgeShape, h = a.__edge;
        if ("curve" === A) e.parentNode && e.parentNode !== n && (h || (h = a.__edge = new r.BezierCurve({
            shape: w(u, o, o),
            style: i.defaults({
                opacity: 0,
                strokeNoScale: !0
            }, u.lineStyle)
        })), r.updateProps(h, {
            shape: w(u, s, l),
            style: i.defaults({
                opacity: 1
            }, u.lineStyle)
        }, t));
        else if ("polyline" === A && "orthogonal" === u.layout && e !== n && e.children && 0 !== e.children.length && !0 === e.isExpand) {
            for(var d = e.children, p = [], g = 0; g < d.length; g++){
                var v = d[g].getLayout();
                p.push([
                    v.x,
                    v.y
                ]);
            }
            h || (h = a.__edge = new f({
                shape: {
                    parentPoint: [
                        l.x,
                        l.y
                    ],
                    childPoints: [
                        [
                            l.x,
                            l.y
                        ]
                    ],
                    orient: u.orient,
                    forkPosition: u.edgeForkPosition
                },
                style: i.defaults({
                    opacity: 0,
                    strokeNoScale: !0
                }, u.lineStyle)
            }));
            r.updateProps(h, {
                shape: {
                    parentPoint: [
                        l.x,
                        l.y
                    ],
                    childPoints: p
                },
                style: i.defaults({
                    opacity: 1
                }, u.lineStyle)
            }, t);
        }
        c.add(h);
    }(s, u, h, n, m, g, y, o, l);
}
function y(t, e, n, i, a, o) {
    for(var s, l = t.tree.getNodeByDataIndex(e), c = t.tree.root, u = l.getModel(), A = (o = v(l, u, o), l.parentNode === c ? l : l.parentNode || l), h = o.edgeShape; null == (s = A.getLayout());)A = A.parentNode === c ? A : A.parentNode || A;
    r.updateProps(n, {
        position: [
            s.x + 1,
            s.y + 1
        ]
    }, a, function() {
        i.remove(n);
        t.setItemGraphicEl(e, null);
    });
    n.fadeOut(null, {
        keepLabel: !0
    });
    var d = t.getItemGraphicEl(A.dataIndex).__edge, f = n.__edge || (!1 === A.isExpand || 1 === A.children.length ? d : void 0);
    h = o.edgeShape;
    f && ("curve" === h ? r.updateProps(f, {
        shape: w(o, s, s),
        style: {
            opacity: 0
        }
    }, a, function() {
        i.remove(f);
    }) : "polyline" === h && "orthogonal" === o.layout && r.updateProps(f, {
        shape: {
            parentPoint: [
                s.x,
                s.y
            ],
            childPoints: [
                [
                    s.x,
                    s.y
                ]
            ]
        },
        style: {
            opacity: 0
        }
    }, a, function() {
        i.remove(f);
    }));
}
function w(t, e, n) {
    var i, r, a, s, l, c, u, A, h = t.orient;
    if ("radial" === t.layout) {
        l = e.rawX;
        u = e.rawY;
        c = n.rawX;
        A = n.rawY;
        var d = o(l, u), f = o(l, u + (A - u) * t.curvature), p = o(c, A + (u - A) * t.curvature), g = o(c, A);
        return {
            x1: d.x,
            y1: d.y,
            x2: g.x,
            y2: g.y,
            cpx1: f.x,
            cpy1: f.y,
            cpx2: p.x,
            cpy2: p.y
        };
    }
    return l = e.x, u = e.y, c = n.x, A = n.y, "LR" !== h && "RL" !== h || (i = l + (c - l) * t.curvature, r = u, a = c + (l - c) * t.curvature, s = A), "TB" !== h && "BT" !== h || (i = l, r = u + (A - u) * t.curvature, a = c, s = A + (u - A) * t.curvature), {
        x1: l,
        y1: u,
        x2: c,
        y2: A,
        cpx1: i,
        cpy1: r,
        cpx2: a,
        cpy2: s
    };
}
module.exports = p;
