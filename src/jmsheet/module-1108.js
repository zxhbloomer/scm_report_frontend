var i = require("./module-3.js"), r = require("./module-80.js"), a = require("./module-367.js"), o = require("./module-75.js"), s = require("./module-62.js"), l = s.encodeHTML, c = s.addCommas, u = require("./module-178.js").wrapTreePathInfo, A = r.extend({
    type: "series.treemap",
    layoutMode: "box",
    dependencies: [
        "grid",
        "polar"
    ],
    preventUsingHoverLayer: !0,
    _viewRoot: null,
    defaultOption: {
        progressive: 0,
        left: "center",
        top: "middle",
        right: null,
        bottom: null,
        width: "80%",
        height: "80%",
        sort: !0,
        clipWindow: "origin",
        squareRatio: .5 * (1 + Math.sqrt(5)),
        leafDepth: null,
        drillDownIcon: "▶",
        zoomToNodeRatio: .1024,
        roam: !0,
        nodeClick: "zoomToNode",
        animation: !0,
        animationDurationUpdate: 900,
        animationEasing: "quinticInOut",
        breadcrumb: {
            show: !0,
            height: 22,
            left: "center",
            top: "bottom",
            emptyItemWidth: 25,
            itemStyle: {
                color: "rgba(0,0,0,0.7)",
                borderColor: "rgba(255,255,255,0.7)",
                borderWidth: 1,
                shadowColor: "rgba(150,150,150,1)",
                shadowBlur: 3,
                shadowOffsetX: 0,
                shadowOffsetY: 0,
                textStyle: {
                    color: "#fff"
                }
            },
            emphasis: {
                textStyle: {}
            }
        },
        label: {
            show: !0,
            distance: 0,
            padding: 5,
            position: "inside",
            color: "#fff",
            ellipsis: !0
        },
        upperLabel: {
            show: !1,
            position: [
                0,
                "50%"
            ],
            height: 20,
            color: "#fff",
            ellipsis: !0,
            verticalAlign: "middle"
        },
        itemStyle: {
            color: null,
            colorAlpha: null,
            colorSaturation: null,
            borderWidth: 0,
            gapWidth: 0,
            borderColor: "#fff",
            borderColorSaturation: null
        },
        emphasis: {
            upperLabel: {
                show: !0,
                position: [
                    0,
                    "50%"
                ],
                color: "#fff",
                ellipsis: !0,
                verticalAlign: "middle"
            }
        },
        visualDimension: 0,
        visualMin: null,
        visualMax: null,
        color: [],
        colorAlpha: null,
        colorSaturation: null,
        colorMappingBy: "index",
        visibleMin: 10,
        childrenVisibleMin: null,
        levels: []
    },
    getInitialData: function(t, e) {
        var n = {
            name: t.name,
            children: t.data
        };
        h(n);
        var r = t.levels || [], s = this.designatedVisualItemStyle = {}, l = new o({
            itemStyle: s
        }, this, e);
        r = t.levels = function(t, e) {
            var n, r = e.get("color");
            if (!r) return;
            if (t = t || [], i.each(t, function(t) {
                var e = new o(t), i = e.get("color");
                (e.get("itemStyle.color") || i && "none" !== i) && (n = !0);
            }), !n) {
                (t[0] || (t[0] = {})).color = r.slice();
            }
            return t;
        }(r, e);
        var c = i.map(r || [], function(t) {
            return new o(t, l, e);
        }, this), u = a.createTree(n, this, function(t) {
            t.wrapMethod("getItemModel", function(t, e) {
                var n = u.getNodeByDataIndex(e), i = c[n.depth];
                return t.parentModel = i || l, t;
            });
        });
        return u.data;
    },
    optionUpdated: function() {
        this.resetViewRoot();
    },
    formatTooltip: function(t) {
        var e = this.getData(), n = this.getRawValue(t), r = i.isArray(n) ? c(n[0]) : c(n), a = e.getName(t);
        return l(a + ": " + r);
    },
    getDataParams: function(t) {
        var e = r.prototype.getDataParams.apply(this, arguments), n = this.getData().tree.getNodeByDataIndex(t);
        return e.treePathInfo = u(n, this), e;
    },
    setLayoutInfo: function(t) {
        this.layoutInfo = this.layoutInfo || {};
        i.extend(this.layoutInfo, t);
    },
    mapIdToIndex: function(t) {
        var e = this._idIndexMap;
        e || (e = this._idIndexMap = i.createHashMap(), this._idIndexMapCount = 0);
        var n = e.get(t);
        return null == n && e.set(t, n = this._idIndexMapCount++), n;
    },
    getViewRoot: function() {
        return this._viewRoot;
    },
    resetViewRoot: function(t) {
        t ? this._viewRoot = t : t = this._viewRoot;
        var e = this.getRawData().tree.root;
        t && (t === e || e.contains(t)) || (this._viewRoot = e);
    }
});
function h(t) {
    var e = 0;
    i.each(t.children, function(t) {
        h(t);
        var n = t.value;
        i.isArray(n) && (n = n[0]);
        e += n;
    });
    var n = t.value;
    i.isArray(n) && (n = n[0]);
    (null == n || isNaN(n)) && (n = e);
    n < 0 && (n = 0);
    i.isArray(t.value) ? t.value[0] = n : t.value = n;
}
module.exports = A;
