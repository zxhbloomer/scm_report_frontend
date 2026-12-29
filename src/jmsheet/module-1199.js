var i = require("./module-3.js"), r = require("./module-80.js"), a = require("./module-367.js"), o = require("./module-75.js"), s = require("./module-178.js").wrapTreePathInfo, l = r.extend({
    type: "series.sunburst",
    _viewRoot: null,
    getInitialData: function(t, e) {
        var n = {
            name: t.name,
            children: t.data
        };
        c(n);
        var r = i.map(t.levels || [], function(t) {
            return new o(t, this, e);
        }, this), s = a.createTree(n, this, function(t) {
            t.wrapMethod("getItemModel", function(t, e) {
                var n = s.getNodeByDataIndex(e), i = r[n.depth];
                return i && (t.parentModel = i), t;
            });
        });
        return s.data;
    },
    optionUpdated: function() {
        this.resetViewRoot();
    },
    getDataParams: function(t) {
        var e = r.prototype.getDataParams.apply(this, arguments), n = this.getData().tree.getNodeByDataIndex(t);
        return e.treePathInfo = s(n, this), e;
    },
    defaultOption: {
        zlevel: 0,
        z: 2,
        center: [
            "50%",
            "50%"
        ],
        radius: [
            0,
            "75%"
        ],
        clockwise: !0,
        startAngle: 90,
        minAngle: 0,
        percentPrecision: 2,
        stillShowZeroSum: !0,
        highlightPolicy: "descendant",
        nodeClick: "rootToNode",
        renderLabelForZeroData: !1,
        label: {
            rotate: "radial",
            show: !0,
            opacity: 1,
            align: "center",
            position: "inside",
            distance: 5,
            silent: !0
        },
        itemStyle: {
            borderWidth: 1,
            borderColor: "white",
            borderType: "solid",
            shadowBlur: 0,
            shadowColor: "rgba(0, 0, 0, 0.2)",
            shadowOffsetX: 0,
            shadowOffsetY: 0,
            opacity: 1
        },
        highlight: {
            itemStyle: {
                opacity: 1
            }
        },
        downplay: {
            itemStyle: {
                opacity: .5
            },
            label: {
                opacity: .6
            }
        },
        animationType: "expansion",
        animationDuration: 1e3,
        animationDurationUpdate: 500,
        animationEasing: "cubicOut",
        data: [],
        levels: [],
        sort: "desc"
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
function c(t) {
    var e = 0;
    i.each(t.children, function(t) {
        c(t);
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
module.exports = l;
