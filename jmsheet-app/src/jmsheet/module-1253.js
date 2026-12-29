var i = require("./module-23.js");
i.registerAction({
    type: "brush",
    event: "brush"
}, function(t, e) {
    e.eachComponent({
        mainType: "brush",
        query: t
    }, function(e) {
        e.setAreas(t.areas);
    });
});
i.registerAction({
    type: "brushSelect",
    event: "brushSelected",
    update: "none"
}, function() {});
i.registerAction({
    type: "brushEnd",
    event: "brushEnd",
    update: "none"
}, function() {});
