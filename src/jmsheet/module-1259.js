var i = require("./module-23.js"), r = require("./module-3.js");
i.registerAction({
    type: "timelineChange",
    event: "timelineChanged",
    update: "prepareAndUpdate"
}, function(t, e) {
    var n = e.getComponent("timeline");
    return n && null != t.currentIndex && (n.setCurrentIndex(t.currentIndex), !n.get("loop", !0) && n.isIndexMax() && n.setPlayState(!1)), e.resetOption("timeline"), r.defaults({
        currentIndex: n.option.currentIndex
    }, t);
});
i.registerAction({
    type: "timelinePlayChange",
    event: "timelinePlayChanged",
    update: "update"
}, function(t, e) {
    var n = e.getComponent("timeline");
    n && null != t.playState && n.setPlayState(t.playState);
});
