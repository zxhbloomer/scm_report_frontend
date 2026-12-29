var i = require("./module-23.js"), r = require("./module-3.js"), a = require("./module-153.js"), o = i.extendComponentModel({
    type: "toolbox",
    layoutMode: {
        type: "box",
        ignoreSize: !0
    },
    optionUpdated: function() {
        o.superApply(this, "optionUpdated", arguments);
        r.each(this.option.feature, function(t, e) {
            var n = a.get(e);
            n && r.merge(t, n.defaultOption);
        });
    },
    defaultOption: {
        show: !0,
        z: 6,
        zlevel: 0,
        orient: "horizontal",
        left: "right",
        top: "top",
        backgroundColor: "transparent",
        borderColor: "#ccc",
        borderRadius: 0,
        borderWidth: 0,
        padding: 5,
        itemSize: 15,
        itemGap: 8,
        showTitle: !0,
        iconStyle: {
            borderColor: "#666",
            color: "none"
        },
        emphasis: {
            iconStyle: {
                borderColor: "#3E98C5"
            }
        },
        tooltip: {
            show: !1
        }
    }
}), s = o;
module.exports = s;
