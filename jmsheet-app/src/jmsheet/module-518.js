var i = require("./module-23.js"), r = require("./module-3.js");
module.exports = function(t, e) {
    r.each(e, function(e) {
        e.update = "updateView";
        i.registerAction(e, function(n, i) {
            var r = {};
            return i.eachComponent({
                mainType: "series",
                subType: t,
                query: n
            }, function(t) {
                t[e.method] && t[e.method](n.name, n.dataIndex);
                var i = t.getData();
                i.each(function(e) {
                    var n = i.getName(e);
                    r[n] = t.isSelected(n) || !1;
                });
            }), {
                name: n.name,
                selected: r,
                seriesId: n.seriesId
            };
        });
    });
};
