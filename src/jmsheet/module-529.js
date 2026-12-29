var i = require("./module-1140.js");
require("./module-109.js").register("parallel", {
    create: function(t, e) {
        var n = [];
        return t.eachComponent("parallel", function(r, a) {
            var o = new i(r, t, e);
            o.name = "parallel_" + a;
            o.resize(r, e);
            r.coordinateSystem = o;
            o.model = r;
            n.push(o);
        }), t.eachSeries(function(e) {
            if ("parallel" === e.get("coordinateSystem")) {
                var n = t.queryComponents({
                    mainType: "parallel",
                    index: e.get("parallelIndex"),
                    id: e.get("parallelId")
                })[0];
                e.coordinateSystem = n.coordinateSystem;
            }
        }), n;
    }
});
