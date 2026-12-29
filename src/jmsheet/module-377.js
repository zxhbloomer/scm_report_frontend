var i = require("./module-23.js"), r = require("./module-3.js"), a = require("./module-375.js");
i.registerAction("dataZoom", function(t, e) {
    var n = a.createLinkedNodesFinder(r.bind(e.eachComponent, e, "dataZoom"), a.eachAxisDim, function(t, e) {
        return t.get(e.axisIndex);
    }), i = [];
    e.eachComponent({
        mainType: "dataZoom",
        query: t
    }, function(t, e) {
        i.push.apply(i, n(t).nodes);
    });
    r.each(i, function(e, n) {
        e.setRawRange({
            start: t.start,
            end: t.end,
            startValue: t.startValue,
            endValue: t.endValue
        });
    });
});
