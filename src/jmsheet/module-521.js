var i = require("./module-23.js"), r = require("./module-3.js"), a = require("./module-364.js").updateCenterAndZoom;
i.registerAction({
    type: "geoRoam",
    event: "geoRoam",
    update: "updateTransform"
}, function(t, e) {
    var n = t.componentType || "series";
    e.eachComponent({
        mainType: n,
        query: t
    }, function(e) {
        var i = e.coordinateSystem;
        if ("geo" === i.type) {
            var o = a(i, t, e.get("scaleLimit"));
            e.setCenter && e.setCenter(o.center);
            e.setZoom && e.setZoom(o.zoom);
            "series" === n && r.each(e.seriesGroup, function(t) {
                t.setCenter(o.center);
                t.setZoom(o.zoom);
            });
        }
    });
});
