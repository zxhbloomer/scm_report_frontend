var i = require("./module-23.js"), r = require("./module-178.js"), a = "sunburstRootToNode";
i.registerAction({
    type: a,
    update: "updateView"
}, function(t, e) {
    e.eachComponent({
        mainType: "series",
        subType: "sunburst",
        query: t
    }, function(e, n) {
        var i = r.retrieveTargetInfo(t, [
            a
        ], e);
        if (i) {
            var o = e.getViewRoot();
            o && (t.direction = r.aboveViewRoot(o, i.node) ? "rollUp" : "drillDown");
            e.resetViewRoot(i.node);
        }
    });
});
var o = "sunburstHighlight";
i.registerAction({
    type: o,
    update: "updateView"
}, function(t, e) {
    e.eachComponent({
        mainType: "series",
        subType: "sunburst",
        query: t
    }, function(e, n) {
        var i = r.retrieveTargetInfo(t, [
            o
        ], e);
        i && (t.highlight = i.node);
    });
});
i.registerAction({
    type: "sunburstUnhighlight",
    update: "updateView"
}, function(t, e) {
    e.eachComponent({
        mainType: "series",
        subType: "sunburst",
        query: t
    }, function(e, n) {
        t.unhighlight = !0;
    });
});
