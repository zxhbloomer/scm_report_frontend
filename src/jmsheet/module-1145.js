var i = require("./module-23.js");
i.registerAction({
    type: "axisAreaSelect",
    event: "axisAreaSelected"
}, function(t, e) {
    e.eachComponent({
        mainType: "parallelAxis",
        query: t
    }, function(e) {
        e.axis.model.setActiveIntervals(t.intervals);
    });
});
i.registerAction("parallelAxisExpand", function(t, e) {
    e.eachComponent({
        mainType: "parallel",
        query: t
    }, function(e) {
        e.setAxisExpand(t);
    });
});
