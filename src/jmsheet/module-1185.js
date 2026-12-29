var i = require("./module-1186.js");
require("./module-109.js").register("single", {
    create: function(t, e) {
        var n = [];
        return t.eachComponent("singleAxis", function(r, a) {
            var o = new i(r, t, e);
            o.name = "single_" + a;
            o.resize(r, e);
            r.coordinateSystem = o;
            n.push(o);
        }), t.eachSeries(function(e) {
            if ("singleAxis" === e.get("coordinateSystem")) {
                var n = t.queryComponents({
                    mainType: "singleAxis",
                    index: e.get("singleAxisIndex"),
                    id: e.get("singleAxisId")
                })[0];
                e.coordinateSystem = n && n.coordinateSystem;
            }
        }), n;
    },
    dimensions: i.prototype.dimensions
});
