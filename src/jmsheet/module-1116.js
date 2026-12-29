var i = require("./module-23.js"), r = require("./module-104.js"), a = require("./module-3.js"), o = require("./module-47.js").defaultEmphasis, s = require("./module-75.js"), l = require("./module-62.js").encodeHTML, c = require("./module-524.js"), u = require("./module-243.js"), A = require("./module-297.js"), h = A.initCurvenessList, d = A.createEdgeMapForCurveness, f = i.extendSeriesModel({
    type: "series.graph",
    init: function(t) {
        f.superApply(this, "init", arguments);
        var e = this;
        function n() {
            return e._categoriesData;
        }
        this.legendVisualProvider = new u(n, n);
        this.fillDataTextStyle(t.edges || t.links);
        this._updateCategoriesData();
    },
    mergeOption: function(t) {
        f.superApply(this, "mergeOption", arguments);
        this.fillDataTextStyle(t.edges || t.links);
        this._updateCategoriesData();
    },
    mergeDefaultAndTheme: function(t) {
        f.superApply(this, "mergeDefaultAndTheme", arguments);
        o(t, [
            "edgeLabel"
        ], [
            "show"
        ]);
    },
    getInitialData: function(t, e) {
        var n = t.edges || t.links || [], i = t.data || t.nodes || [], r = this;
        if (i && n) {
            h(this);
            var o = c(i, n, this, !0, function(t, n) {
                t.wrapMethod("getItemModel", function(t) {
                    var e = r._categoriesModels[t.getShallow("category")];
                    return e && (e.parentModel = t.parentModel, t.parentModel = e), t;
                });
                var i = r.getModel("edgeLabel"), a = new s({
                    label: i.option
                }, i.parentModel, e), o = r.getModel("emphasis.edgeLabel"), l = new s({
                    emphasis: {
                        label: o.option
                    }
                }, o.parentModel, e);
                function c(t) {
                    return (t = this.parsePath(t)) && "label" === t[0] ? a : t && "emphasis" === t[0] && "label" === t[1] ? l : this.parentModel;
                }
                n.wrapMethod("getItemModel", function(t) {
                    return t.customizeGetParent(c), t;
                });
            });
            return a.each(o.edges, function(t) {
                d(t.node1, t.node2, this, t.dataIndex);
            }, this), o.data;
        }
    },
    getGraph: function() {
        return this.getData().graph;
    },
    getEdgeData: function() {
        return this.getGraph().edgeData;
    },
    getCategoriesData: function() {
        return this._categoriesData;
    },
    formatTooltip: function(t, e, n) {
        if ("edge" === n) {
            var i = this.getData(), r = this.getDataParams(t, n), a = i.graph.getEdgeByIndex(t), o = i.getName(a.node1.dataIndex), s = i.getName(a.node2.dataIndex), c = [];
            return null != o && c.push(o), null != s && c.push(s), c = l(c.join(" > ")), r.value && (c += " : " + l(r.value)), c;
        }
        return f.superApply(this, "formatTooltip", arguments);
    },
    _updateCategoriesData: function() {
        var t = a.map(this.option.categories || [], function(t) {
            return null != t.value ? t : a.extend({
                value: 0
            }, t);
        }), e = new r([
            "value"
        ], this);
        e.initData(t);
        this._categoriesData = e;
        this._categoriesModels = e.mapArray(function(t) {
            return e.getItemModel(t, !0);
        });
    },
    setZoom: function(t) {
        this.option.zoom = t;
    },
    setCenter: function(t) {
        this.option.center = t;
    },
    isAnimationEnabled: function() {
        return f.superCall(this, "isAnimationEnabled") && !("force" === this.get("layout") && this.get("force.layoutAnimation"));
    },
    defaultOption: {
        zlevel: 0,
        z: 2,
        coordinateSystem: "view",
        legendHoverLink: !0,
        hoverAnimation: !0,
        layout: null,
        focusNodeAdjacency: !1,
        circular: {
            rotateLabel: !1
        },
        force: {
            initLayout: null,
            repulsion: [
                0,
                50
            ],
            gravity: .1,
            friction: .6,
            edgeLength: 30,
            layoutAnimation: !0
        },
        left: "center",
        top: "center",
        symbol: "circle",
        symbolSize: 10,
        edgeSymbol: [
            "none",
            "none"
        ],
        edgeSymbolSize: 10,
        edgeLabel: {
            position: "middle",
            distance: 5
        },
        draggable: !1,
        roam: !1,
        center: null,
        zoom: 1,
        nodeScaleRatio: .6,
        label: {
            show: !1,
            formatter: "{b}"
        },
        itemStyle: {},
        lineStyle: {
            color: "#aaa",
            width: 1,
            opacity: .5
        },
        emphasis: {
            label: {
                show: !0
            }
        }
    }
}), p = f;
module.exports = p;
