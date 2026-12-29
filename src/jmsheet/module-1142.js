var i = require("./module-3.js"), r = require("./module-79.js");
require("./module-1143.js");
var a = r.extend({
    type: "parallel",
    dependencies: [
        "parallelAxis"
    ],
    coordinateSystem: null,
    dimensions: null,
    parallelAxisIndex: null,
    layoutMode: "box",
    defaultOption: {
        zlevel: 0,
        z: 0,
        left: 80,
        top: 60,
        right: 80,
        bottom: 60,
        layout: "horizontal",
        axisExpandable: !1,
        axisExpandCenter: null,
        axisExpandCount: 0,
        axisExpandWidth: 50,
        axisExpandRate: 17,
        axisExpandDebounce: 50,
        axisExpandSlideTriggerArea: [
            -.15,
            .05,
            .4
        ],
        axisExpandTriggerOn: "click",
        parallelAxisDefault: null
    },
    init: function() {
        r.prototype.init.apply(this, arguments);
        this.mergeOption({});
    },
    mergeOption: function(t) {
        var e = this.option;
        t && i.merge(e, t, !0);
        this._initDimensions();
    },
    contains: function(t, e) {
        var n = t.get("parallelIndex");
        return null != n && e.getComponent("parallel", n) === this;
    },
    setAxisExpand: function(t) {
        i.each([
            "axisExpandable",
            "axisExpandCenter",
            "axisExpandCount",
            "axisExpandWidth",
            "axisExpandWindow"
        ], function(e) {
            t.hasOwnProperty(e) && (this.option[e] = t[e]);
        }, this);
    },
    _initDimensions: function() {
        var t = this.dimensions = [], e = this.parallelAxisIndex = [], n = i.filter(this.dependentModels.parallelAxis, function(t) {
            return (t.get("parallelIndex") || 0) === this.componentIndex;
        }, this);
        i.each(n, function(n) {
            t.push("dim" + n.get("dim"));
            e.push(n.componentIndex);
        });
    }
});
module.exports = a;
