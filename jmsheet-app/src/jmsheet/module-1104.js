var i = require("./module-23.js"), r = require("./module-364.js").updateCenterAndZoom;
i.registerAction({
    type: "treeExpandAndCollapse",
    event: "treeExpandAndCollapse",
    update: "update"
}, function(t, e) {
    e.eachComponent({
        mainType: "series",
        subType: "tree",
        query: t
    }, function(e) {
        var n = t.dataIndex, i = e.getData().tree.getNodeByDataIndex(n);
        i.isExpand = !i.isExpand;
    });
});
i.registerAction({
    type: "treeRoam",
    event: "treeRoam",
    update: "none"
}, function(t, e) {
    e.eachComponent({
        mainType: "series",
        subType: "tree",
        query: t
    }, function(e) {
        var n = e.coordinateSystem, i = r(n, t);
        e.setCenter && e.setCenter(i.center);
        e.setZoom && e.setZoom(i.zoom);
    });
});
