var i = require("./module-23.js"), r = require("./module-3.js");
function a(t, e) {
    e.update = "updateView";
    i.registerAction(e, function(e, n) {
        var i = {};
        return n.eachComponent({
            mainType: "geo",
            query: e
        }, function(n) {
            n[t](e.name);
            var a = n.coordinateSystem;
            r.each(a.regions, function(t) {
                i[t.name] = n.isSelected(t.name) || !1;
            });
        }), {
            selected: i,
            name: e.name
        };
    });
}
require("./module-1224.js");
require("./module-365.js");
require("./module-1225.js");
require("./module-521.js");
a("toggleSelected", {
    type: "geoToggleSelect",
    event: "geoselectchanged"
});
a("select", {
    type: "geoSelect",
    event: "geoselected"
});
a("unSelect", {
    type: "geoUnSelect",
    event: "geounselected"
});
