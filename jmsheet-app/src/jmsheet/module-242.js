var i = require("./module-23.js"), r = require("./module-3.js"), a = require("./module-32.js");
require("./module-361.js");
require("./module-1061.js");
i.extendComponentView({
    type: "grid",
    render: function(t, e) {
        this.group.removeAll();
        t.get("show") && this.group.add(new a.Rect({
            shape: t.coordinateSystem.getRect(),
            style: r.defaults({
                fill: t.get("backgroundColor")
            }, t.getItemStyle()),
            silent: !0,
            z2: -1
        }));
    }
});
i.registerPreprocessor(function(t) {
    t.xAxis && t.yAxis && !t.grid && (t.grid = {});
});
