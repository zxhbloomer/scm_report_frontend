for(var i = require("./module-23.js"), r = require("./module-178.js"), a = function() {}, o = [
    "treemapZoomToNode",
    "treemapRender",
    "treemapMove"
], s = 0; s < o.length; s++)i.registerAction({
    type: o[s],
    update: "updateView"
}, a);
i.registerAction({
    type: "treemapRootToNode",
    update: "updateView"
}, function(t, e) {
    e.eachComponent({
        mainType: "series",
        subType: "treemap",
        query: t
    }, function(e, n) {
        var i = r.retrieveTargetInfo(t, [
            "treemapZoomToNode",
            "treemapRootToNode"
        ], e);
        if (i) {
            var a = e.getViewRoot();
            a && (t.direction = r.aboveViewRoot(a, i.node) ? "rollUp" : "drillDown");
            e.resetViewRoot(i.node);
        }
    });
});
