var i = require("./module-287.js").extend({
    type: "dataZoom",
    render: function(t, e, n, i) {
        this.dataZoomModel = t;
        this.ecModel = e;
        this.api = n;
    },
    getTargetCoordInfo: function() {
        var t = this.dataZoomModel, e = this.ecModel, n = {};
        return t.eachTargetAxis(function(t, i) {
            var r = e.getComponent(t.axis, i);
            if (r) {
                var a = r.getCoordSysModel();
                a && function(t, e, n, i) {
                    for(var r, a = 0; a < n.length; a++)if (n[a].model === t) {
                        r = n[a];
                        break;
                    }
                    r || n.push(r = {
                        model: t,
                        axisModels: [],
                        coordIndex: i
                    });
                    r.axisModels.push(e);
                }(a, r, n[a.mainType] || (n[a.mainType] = []), a.componentIndex);
            }
        }, this), n;
    }
});
module.exports = i;
