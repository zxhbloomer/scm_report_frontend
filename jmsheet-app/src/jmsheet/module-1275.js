var i = require("./module-23.js"), r = require("./module-3.js");
function a(t, e, n) {
    var i, a = {}, o = "toggleSelected" === t;
    return n.eachComponent("legend", function(n) {
        o && null != i ? n[i ? "select" : "unSelect"](e.name) : "allSelect" === t || "inverseSelect" === t ? n[t]() : (n[t](e.name), i = n.isSelected(e.name));
        var s = n.getData();
        r.each(s, function(t) {
            var e = t.get("name");
            if ("\n" !== e && "" !== e) {
                var i = n.isSelected(e);
                a.hasOwnProperty(e) ? a[e] = a[e] && i : a[e] = i;
            }
        });
    }), "allSelect" === t || "inverseSelect" === t ? {
        selected: a
    } : {
        name: e.name,
        selected: a
    };
}
i.registerAction("legendToggleSelect", "legendselectchanged", r.curry(a, "toggleSelected"));
i.registerAction("legendAllSelect", "legendselectall", r.curry(a, "allSelect"));
i.registerAction("legendInverseSelect", "legendinverseselect", r.curry(a, "inverseSelect"));
i.registerAction("legendSelect", "legendselected", r.curry(a, "select"));
i.registerAction("legendUnSelect", "legendunselected", r.curry(a, "unSelect"));
