var i = require("./module-23.js"), r = require("./module-364.js").updateCenterAndZoom;
require("./module-525.js");
i.registerAction({
    type: "graphRoam",
    event: "graphRoam",
    update: "none"
}, function(t, e) {
    e.eachComponent({
        mainType: "series",
        query: t
    }, function(e) {
        var n = e.coordinateSystem, i = r(n, t);
        e.setCenter && e.setCenter(i.center);
        e.setZoom && e.setZoom(i.zoom);
    });
});
