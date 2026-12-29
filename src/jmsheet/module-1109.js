var i = require("./module-23.js"), r = require("./module-3.js"), a = require("./module-32.js"), o = require("./module-175.js"), s = require("./module-178.js"), l = require("./module-1110.js"), c = require("./module-245.js"), u = require("./module-66.js"), A = require("./module-90.js"), h = require("./module-1111.js"), d = require("./module-197.js"), f = require("./module-62.js").windowOpen, p = r.bind, g = a.Group, v = a.Rect, m = r.each, y = [
    "label"
], w = [
    "emphasis",
    "label"
], b = [
    "upperLabel"
], x = [
    "emphasis",
    "upperLabel"
], B = 10, C = d([
    [
        "fill",
        "color"
    ],
    [
        "stroke",
        "strokeColor"
    ],
    [
        "lineWidth",
        "strokeWidth"
    ],
    [
        "shadowBlur"
    ],
    [
        "shadowOffsetX"
    ],
    [
        "shadowOffsetY"
    ],
    [
        "shadowColor"
    ]
]), _ = function(t) {
    var e = C(t);
    return e.stroke = e.fill = e.lineWidth = null, e;
}, S = i.extendChartView({
    type: "treemap",
    init: function(t, e) {
        this._containerGroup;
        this._storage = {
            nodeGroup: [],
            background: [],
            content: []
        };
        this._oldTree;
        this._breadcrumb;
        this._controller;
        this._state = "ready";
    },
    render: function(t, e, n, i) {
        var a = e.findComponents({
            mainType: "series",
            subType: "treemap",
            query: i
        });
        if (!(r.indexOf(a, t) < 0)) {
            this.seriesModel = t;
            this.api = n;
            this.ecModel = e;
            var o = s.retrieveTargetInfo(i, [
                "treemapZoomToNode",
                "treemapRootToNode"
            ], t), l = i && i.type, c = t.layoutInfo, u = !this._oldTree, A = this._storage, h = "treemapRootToNode" === l && o && A ? {
                rootNodeGroup: A.nodeGroup[o.node.getRawIndex()],
                direction: i.direction
            } : null, d = this._giveContainerGroup(c), f = this._doRender(d, t, h);
            u || l && "treemapZoomToNode" !== l && "treemapRootToNode" !== l ? f.renderFinally() : this._doAnimation(d, f, t, h);
            this._resetController(n);
            this._renderBreadcrumb(t, n, o);
        }
    },
    _giveContainerGroup: function(t) {
        var e = this._containerGroup;
        return e || (e = this._containerGroup = new g, this._initEvents(e), this.group.add(e)), e.attr("position", [
            t.x,
            t.y
        ]), e;
    },
    _doRender: function(t, e, n) {
        var i = e.getData().tree, a = this._oldTree, s = {
            nodeGroup: [],
            background: [],
            content: []
        }, l = {
            nodeGroup: [],
            background: [],
            content: []
        }, c = this._storage, u = [], A = r.curry(k, e, l, c, n, s, u);
        !function t(e, n, i, a, s) {
            a ? (n = e, m(e, function(t, e) {
                !t.isRemoved() && c(e, e);
            })) : new o(n, e, l, l).add(c).update(c).remove(r.curry(c, null)).execute();
            function l(t) {
                return t.getId();
            }
            function c(r, o) {
                var l = null != r ? e[r] : null, c = null != o ? n[o] : null, u = A(l, c, i, s);
                u && t(l && l.viewChildren || [], c && c.viewChildren || [], u, a, s + 1);
            }
        }(i.root ? [
            i.root
        ] : [], a && a.root ? [
            a.root
        ] : [], t, i === a || !a, 0);
        var h = function(t) {
            var e = {
                nodeGroup: [],
                background: [],
                content: []
            };
            return t && m(t, function(t, n) {
                var i = e[n];
                m(t, function(t) {
                    t && (i.push(t), t.__tmWillDelete = 1);
                });
            }), e;
        }(c);
        return this._oldTree = i, this._storage = l, {
            lastsForAnimation: s,
            willDeleteEls: h,
            renderFinally: function() {
                m(h, function(t) {
                    m(t, function(t) {
                        t.parent && t.parent.remove(t);
                    });
                });
                m(u, function(t) {
                    t.invisible = !0;
                    t.dirty();
                });
            }
        };
    },
    _doAnimation: function(t, e, n, i) {
        if (n.get("animation")) {
            var a = n.get("animationDurationUpdate"), o = n.get("animationEasing"), s = h.createWrap();
            m(e.willDeleteEls, function(t, e) {
                m(t, function(t, n) {
                    if (!t.invisible) {
                        var r, l = t.parent;
                        if (i && "drillDown" === i.direction) r = l === i.rootNodeGroup ? {
                            shape: {
                                x: 0,
                                y: 0,
                                width: l.__tmNodeWidth,
                                height: l.__tmNodeHeight
                            },
                            style: {
                                opacity: 0
                            }
                        } : {
                            style: {
                                opacity: 0
                            }
                        };
                        else {
                            var c = 0, u = 0;
                            l.__tmWillDelete || (c = l.__tmNodeWidth / 2, u = l.__tmNodeHeight / 2);
                            r = "nodeGroup" === e ? {
                                position: [
                                    c,
                                    u
                                ],
                                style: {
                                    opacity: 0
                                }
                            } : {
                                shape: {
                                    x: c,
                                    y: u,
                                    width: 0,
                                    height: 0
                                },
                                style: {
                                    opacity: 0
                                }
                            };
                        }
                        r && s.add(t, r, a, o);
                    }
                });
            });
            m(this._storage, function(t, n) {
                m(t, function(t, i) {
                    var l = e.lastsForAnimation[n][i], c = {};
                    l && ("nodeGroup" === n ? l.old && (c.position = t.position.slice(), t.attr("position", l.old)) : (l.old && (c.shape = r.extend({}, t.shape), t.setShape(l.old)), l.fadein ? (t.setStyle("opacity", 0), c.style = {
                        opacity: 1
                    }) : 1 !== t.style.opacity && (c.style = {
                        opacity: 1
                    })), s.add(t, c, a, o));
                });
            }, this);
            this._state = "animating";
            s.done(p(function() {
                this._state = "ready";
                e.renderFinally();
            }, this)).start();
        }
    },
    _resetController: function(t) {
        var e = this._controller;
        e || ((e = this._controller = new c(t.getZr())).enable(this.seriesModel.get("roam")), e.on("pan", p(this._onPan, this)), e.on("zoom", p(this._onZoom, this)));
        var n = new u(0, 0, t.getWidth(), t.getHeight());
        e.setPointerChecker(function(t, e, i) {
            return n.contain(e, i);
        });
    },
    _clearController: function() {
        var t = this._controller;
        t && (t.dispose(), t = null);
    },
    _onPan: function(t) {
        if ("animating" !== this._state && (Math.abs(t.dx) > 3 || Math.abs(t.dy) > 3)) {
            var e = this.seriesModel.getData().tree.root;
            if (!e) return;
            var n = e.getLayout();
            if (!n) return;
            this.api.dispatchAction({
                type: "treemapMove",
                from: this.uid,
                seriesId: this.seriesModel.id,
                rootRect: {
                    x: n.x + t.dx,
                    y: n.y + t.dy,
                    width: n.width,
                    height: n.height
                }
            });
        }
    },
    _onZoom: function(t) {
        var e = t.originX, n = t.originY;
        if ("animating" !== this._state) {
            var i = this.seriesModel.getData().tree.root;
            if (!i) return;
            var r = i.getLayout();
            if (!r) return;
            var a = new u(r.x, r.y, r.width, r.height), o = this.seriesModel.layoutInfo;
            e -= o.x;
            n -= o.y;
            var s = A.create();
            A.translate(s, s, [
                -e,
                -n
            ]);
            A.scale(s, s, [
                t.scale,
                t.scale
            ]);
            A.translate(s, s, [
                e,
                n
            ]);
            a.applyTransform(s);
            this.api.dispatchAction({
                type: "treemapRender",
                from: this.uid,
                seriesId: this.seriesModel.id,
                rootRect: {
                    x: a.x,
                    y: a.y,
                    width: a.width,
                    height: a.height
                }
            });
        }
    },
    _initEvents: function(t) {
        t.on("click", function(t) {
            if ("ready" === this._state) {
                var e = this.seriesModel.get("nodeClick", !0);
                if (e) {
                    var n = this.findTarget(t.offsetX, t.offsetY);
                    if (n) {
                        var i = n.node;
                        if (i.getLayout().isLeafRoot) this._rootToNode(n);
                        else if ("zoomToNode" === e) this._zoomToNode(n);
                        else if ("link" === e) {
                            var r = i.hostTree.data.getItemModel(i.dataIndex), a = r.get("link", !0), o = r.get("target", !0) || "blank";
                            a && f(a, o);
                        }
                    }
                }
            }
        }, this);
    },
    _renderBreadcrumb: function(t, e, n) {
        n || (n = null != t.get("leafDepth", !0) ? {
            node: t.getViewRoot()
        } : this.findTarget(e.getWidth() / 2, e.getHeight() / 2)) || (n = {
            node: t.getData().tree.root
        });
        (this._breadcrumb || (this._breadcrumb = new l(this.group))).render(t, e, n.node, p(function(e) {
            "animating" !== this._state && (s.aboveViewRoot(t.getViewRoot(), e) ? this._rootToNode({
                node: e
            }) : this._zoomToNode({
                node: e
            }));
        }, this));
    },
    remove: function() {
        this._clearController();
        this._containerGroup && this._containerGroup.removeAll();
        this._storage = {
            nodeGroup: [],
            background: [],
            content: []
        };
        this._state = "ready";
        this._breadcrumb && this._breadcrumb.remove();
    },
    dispose: function() {
        this._clearController();
    },
    _zoomToNode: function(t) {
        this.api.dispatchAction({
            type: "treemapZoomToNode",
            from: this.uid,
            seriesId: this.seriesModel.id,
            targetNode: t.node
        });
    },
    _rootToNode: function(t) {
        this.api.dispatchAction({
            type: "treemapRootToNode",
            from: this.uid,
            seriesId: this.seriesModel.id,
            targetNode: t.node
        });
    },
    findTarget: function(t, e) {
        var n;
        return this.seriesModel.getViewRoot().eachNode({
            attr: "viewChildren",
            order: "preorder"
        }, function(i) {
            var r = this._storage.background[i.getRawIndex()];
            if (r) {
                var a = r.transformCoordToLocal(t, e), o = r.shape;
                if (!(o.x <= a[0] && a[0] <= o.x + o.width && o.y <= a[1] && a[1] <= o.y + o.height)) return !1;
                n = {
                    node: i,
                    offsetX: a[0],
                    offsetY: a[1]
                };
            }
        }, this), n;
    }
});
function k(t, e, n, i, o, s, l, c, u, A) {
    if (l) {
        var h = l.getLayout(), d = t.getData();
        if (d.setItemGraphicEl(l.dataIndex, null), h && h.isInView) {
            var f = h.width, p = h.height, m = h.borderWidth, B = h.invisible, S = l.getRawIndex(), k = c && c.getRawIndex(), L = l.viewChildren, M = h.upperHeight, T = L && L.length, D = l.getModel("itemStyle"), F = l.getModel("emphasis.itemStyle"), E = H("nodeGroup", g);
            if (E) {
                if (u.add(E), E.attr("position", [
                    h.x || 0,
                    h.y || 0
                ]), E.__tmNodeWidth = f, E.__tmNodeHeight = p, h.isAboveViewRoot) return E;
                var O = l.getModel(), P = H("background", v, A, 1);
                if (P && function(e, n, i) {
                    if (n.dataIndex = l.dataIndex, n.seriesIndex = t.seriesIndex, n.setShape({
                        x: 0,
                        y: 0,
                        width: f,
                        height: p
                    }), B) U(n);
                    else {
                        n.invisible = !1;
                        var r = l.getVisual("borderColor", !0), o = F.get("borderColor"), s = _(D);
                        s.fill = r;
                        var c = C(F);
                        if (c.fill = o, i) {
                            var u = f - 2 * m;
                            Q(s, c, r, u, M, {
                                x: m,
                                y: 0,
                                width: u,
                                height: M
                            });
                        } else s.text = c.text = null;
                        n.setStyle(s);
                        a.setElementHoverStyle(n, c);
                    }
                    e.add(n);
                }(E, P, T && h.upperLabelHeight), T) a.isHighDownDispatcher(E) && a.setAsHighDownDispatcher(E, !1), P && (a.setAsHighDownDispatcher(P, !0), d.setItemGraphicEl(l.dataIndex, P));
                else {
                    var N = H("content", v, A, 2);
                    N && function(e, n) {
                        n.dataIndex = l.dataIndex;
                        n.seriesIndex = t.seriesIndex;
                        var i = Math.max(f - 2 * m, 0), r = Math.max(p - 2 * m, 0);
                        if (n.culling = !0, n.setShape({
                            x: m,
                            y: m,
                            width: i,
                            height: r
                        }), B) U(n);
                        else {
                            n.invisible = !1;
                            var o = l.getVisual("color", !0), s = _(D);
                            s.fill = o;
                            var c = C(F);
                            Q(s, c, o, i, r);
                            n.setStyle(s);
                            a.setElementHoverStyle(n, c);
                        }
                        e.add(n);
                    }(E, N);
                    P && a.isHighDownDispatcher(P) && a.setAsHighDownDispatcher(P, !1);
                    a.setAsHighDownDispatcher(E, !0);
                    d.setItemGraphicEl(l.dataIndex, E);
                }
                return E;
            }
        }
    }
    function U(t) {
        !t.invisible && s.push(t);
    }
    function Q(e, n, i, o, s, c) {
        var u = O.get("name"), A = O.getModel(c ? b : y), d = O.getModel(c ? x : w), f = A.getShallow("show");
        a.setLabelStyle(e, n, A, d, {
            defaultText: f ? u : null,
            autoColor: i,
            isRectText: !0,
            labelFetcher: t,
            labelDataIndex: l.dataIndex,
            labelProp: c ? "upperLabel" : "label"
        });
        R(e, c, h);
        R(n, c, h);
        c && (e.textRect = r.clone(c));
        e.truncate = f && A.get("ellipsis") ? {
            outerWidth: o,
            outerHeight: s,
            minChar: 2
        } : null;
    }
    function R(e, n, i) {
        var r = e.text;
        if (!n && i.isLeafRoot && null != r) {
            var a = t.get("drillDownIcon", !0);
            e.text = a ? a + " " + r : r;
        }
    }
    function H(t, a, s, c) {
        var u = null != k && n[t][k], A = o[t];
        return u ? (n[t][k] = null, function(t, e, n) {
            var i = t[S] = {};
            i.old = "nodeGroup" === n ? e.position.slice() : r.extend({}, e.shape);
        }(A, u, t)) : B || ((u = new a({
            z: I(s, c)
        })).__tmDepth = s, u.__tmStorageName = t, function(t, e, n) {
            var r = t[S] = {}, a = l.parentNode;
            if (a && (!i || "drillDown" === i.direction)) {
                var s = 0, c = 0, u = o.background[a.getRawIndex()];
                !i && u && u.old && (s = u.old.width, c = u.old.height);
                r.old = "nodeGroup" === n ? [
                    0,
                    c
                ] : {
                    x: s,
                    y: c,
                    width: 0,
                    height: 0
                };
            }
            r.fadein = "nodeGroup" !== n;
        }(A, 0, t)), e[t][S] = u;
    }
}
function I(t, e) {
    var n = t * B + e;
    return (n - 1) / n;
}
module.exports = S;
