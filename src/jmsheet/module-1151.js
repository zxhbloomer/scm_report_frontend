var i = require("./module-80.js"), r = require("./module-524.js"), a = require("./module-62.js").encodeHTML, o = require("./module-75.js"), s = (require("./module-51.js").__DEV__, i.extend({
    type: "series.sankey",
    layoutInfo: null,
    levelModels: null,
    getInitialData: function(t, e) {
        for(var n = t.edges || t.links, i = t.data || t.nodes, a = t.levels, s = this.levelModels = {}, l = 0; l < a.length; l++)null != a[l].depth && a[l].depth >= 0 && (s[a[l].depth] = new o(a[l], this, e));
        if (i && n) return r(i, n, this, !0, function(t, e) {
            t.wrapMethod("getItemModel", function(t, e) {
                return t.customizeGetParent(function(t) {
                    var n = this.parentModel, i = n.getData().getItemLayout(e).depth;
                    return n.levelModels[i] || this.parentModel;
                }), t;
            });
            e.wrapMethod("getItemModel", function(t, e) {
                return t.customizeGetParent(function(t) {
                    var n = this.parentModel, i = n.getGraph().getEdgeByIndex(e).node1.getLayout().depth;
                    return n.levelModels[i] || this.parentModel;
                }), t;
            });
        }).data;
    },
    setNodePosition: function(t, e) {
        var n = this.option.data[t];
        n.localX = e[0];
        n.localY = e[1];
    },
    getGraph: function() {
        return this.getData().graph;
    },
    getEdgeData: function() {
        return this.getGraph().edgeData;
    },
    formatTooltip: function(t, e, n) {
        if ("edge" === n) {
            var i = this.getDataParams(t, n), r = i.data, o = r.source + " -- " + r.target;
            return i.value && (o += " : " + i.value), a(o);
        }
        if ("node" === n) {
            var l = this.getGraph().getNodeByIndex(t).getLayout().value, c = this.getDataParams(t, n).data.name;
            if (l) o = c + " : " + l;
            return a(o);
        }
        return s.superCall(this, "formatTooltip", t, e);
    },
    optionUpdated: function() {
        var t = this.option;
        !0 === t.focusNodeAdjacency && (t.focusNodeAdjacency = "allEdges");
    },
    getDataParams: function(t, e) {
        var n = s.superCall(this, "getDataParams", t, e);
        if (null == n.value && "node" === e) {
            var i = this.getGraph().getNodeByIndex(t).getLayout().value;
            n.value = i;
        }
        return n;
    },
    defaultOption: {
        zlevel: 0,
        z: 2,
        coordinateSystem: "view",
        layout: null,
        left: "5%",
        top: "5%",
        right: "20%",
        bottom: "5%",
        orient: "horizontal",
        nodeWidth: 20,
        nodeGap: 8,
        draggable: !0,
        focusNodeAdjacency: !1,
        layoutIterations: 32,
        label: {
            show: !0,
            position: "right",
            color: "#000",
            fontSize: 12
        },
        levels: [],
        nodeAlign: "justify",
        itemStyle: {
            borderWidth: 1,
            borderColor: "#333"
        },
        lineStyle: {
            color: "#314656",
            opacity: .2,
            curveness: .5
        },
        emphasis: {
            label: {
                show: !0
            },
            lineStyle: {
                opacity: .5
            }
        },
        animationEasing: "linear",
        animationDuration: 1e3
    }
})), l = s;
module.exports = l;
