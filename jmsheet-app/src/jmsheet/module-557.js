require("./module-23.js").registerAction({
    type: "selectDataRange",
    event: "dataRangeSelected",
    update: "update"
}, function(t, e) {
    e.eachComponent({
        mainType: "visualMap",
        query: t
    }, function(e) {
        e.setSelected(t.selected);
    });
});
