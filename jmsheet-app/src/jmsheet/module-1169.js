var i = require("./module-23.js"), r = require("./module-239.js"), a = require("./module-1170.js"), o = require("./module-90.js"), s = require("./module-241.js"), l = i.extendChartView({
    type: "effectScatter",
    init: function() {
        this._symbolDraw = new r(a);
    },
    render: function(t, e, n) {
        var i = t.getData(), r = this._symbolDraw;
        r.updateData(i);
        this.group.add(r.group);
    },
    updateTransform: function(t, e, n) {
        var i = t.getData();
        this.group.dirty();
        var r = s().reset(t);
        r.progress && r.progress({
            start: 0,
            end: i.count()
        }, i);
        this._symbolDraw.updateLayout(i);
    },
    _updateGroupTransform: function(t) {
        var e = t.coordinateSystem;
        e && e.getRoamTransform && (this.group.transform = o.clone(e.getRoamTransform()), this.group.decomposeTransform());
    },
    remove: function(t, e) {
        this._symbolDraw && this._symbolDraw.remove(e);
    },
    dispose: function() {}
});
module.exports = l;
