var i = require("./module-23.js");
require("./module-525.js");
i.registerAction({
    type: "dragNode",
    event: "dragnode",
    update: "update"
}, function(t, e) {
    e.eachComponent({
        mainType: "series",
        subType: "sankey",
        query: t
    }, function(e) {
        e.setNodePosition(t.dataIndex, [
            t.localX,
            t.localY
        ]);
    });
});
