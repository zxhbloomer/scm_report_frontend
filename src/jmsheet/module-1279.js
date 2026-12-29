require("./module-23.js").registerAction("legendScroll", "legendscroll", function(t, e) {
    var n = t.scrollDataIndex;
    null != n && e.eachComponent({
        mainType: "legend",
        subType: "scroll",
        query: t
    }, function(t) {
        t.setScrollDataIndex(n);
    });
});
