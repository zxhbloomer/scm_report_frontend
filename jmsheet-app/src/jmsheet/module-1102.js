var i = require("./module-80.js"), r = require("./module-367.js"), a = require("./module-62.js").encodeHTML, o = require("./module-75.js"), s = i.extend({
    type: "series.tree",
    layoutInfo: null,
    layoutMode: "box",
    getInitialData: function(t) {
        var e = {
            name: t.name,
            children: t.data
        }, n = t.leaves || {}, i = new o(n, this, this.ecModel), a = r.createTree(e, this, function(t) {
            t.wrapMethod("getItemModel", function(t, e) {
                var n = a.getNodeByDataIndex(e);
                return n.children.length && n.isExpand || (t.parentModel = i), t;
            });
        });
        var s = 0;
        a.eachNode("preorder", function(t) {
            t.depth > s && (s = t.depth);
        });
        var l = t.expandAndCollapse && t.initialTreeDepth >= 0 ? t.initialTreeDepth : s;
        return a.root.eachNode("preorder", function(t) {
            var e = t.hostTree.data.getRawDataItem(t.dataIndex);
            t.isExpand = e && null != e.collapsed ? !e.collapsed : t.depth <= l;
        }), a.data;
    },
    getOrient: function() {
        var t = this.get("orient");
        return "horizontal" === t ? t = "LR" : "vertical" === t && (t = "TB"), t;
    },
    setZoom: function(t) {
        this.option.zoom = t;
    },
    setCenter: function(t) {
        this.option.center = t;
    },
    formatTooltip: function(t) {
        for(var e = this.getData().tree, n = e.root.children[0], i = e.getNodeByDataIndex(t), r = i.getValue(), o = i.name; i && i !== n;)o = i.parentNode.name + "." + o, i = i.parentNode;
        return a(o + (isNaN(r) || null == r ? "" : " : " + r));
    },
    defaultOption: {
        zlevel: 0,
        z: 2,
        coordinateSystem: "view",
        left: "12%",
        top: "12%",
        right: "12%",
        bottom: "12%",
        layout: "orthogonal",
        edgeShape: "curve",
        edgeForkPosition: "50%",
        roam: !1,
        nodeScaleRatio: .4,
        center: null,
        zoom: 1,
        orient: "LR",
        symbol: "emptyCircle",
        symbolSize: 7,
        expandAndCollapse: !0,
        initialTreeDepth: 2,
        lineStyle: {
            color: "#ccc",
            width: 1.5,
            curveness: .5
        },
        itemStyle: {
            color: "lightsteelblue",
            borderColor: "#c23531",
            borderWidth: 1.5
        },
        label: {
            show: !0,
            color: "#555"
        },
        leaves: {
            label: {
                show: !0
            }
        },
        animationEasing: "linear",
        animationDuration: 700,
        animationDurationUpdate: 1e3
    }
});
module.exports = s;
