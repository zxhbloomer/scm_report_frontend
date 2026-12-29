var i = require("./module-23.js"), r = require("./module-3.js"), a = i.extendComponentView({
    type: "marker",
    init: function() {
        this.markerGroupMap = r.createHashMap();
    },
    render: function(t, e, n) {
        var i = this.markerGroupMap;
        i.each(function(t) {
            t.__keep = !1;
        });
        var r = this.type + "Model";
        e.eachSeries(function(t) {
            var i = t[r];
            i && this.renderSeries(t, i, e, n);
        }, this);
        i.each(function(t) {
            !t.__keep && this.group.remove(t.group);
        }, this);
    },
    renderSeries: function() {}
});
module.exports = a;
