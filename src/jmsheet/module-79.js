var i = require("./module-3.js"), r = require("./module-75.js"), a = require("./module-235.js"), o = require("./module-130.js"), s = o.enableClassManagement, l = o.parseClassType, c = require("./module-47.js").makeInner, u = require("./module-61.js"), A = require("./module-1034.js"), h = c(), d = r.extend({
    type: "component",
    id: "",
    name: "",
    mainType: "",
    subType: "",
    componentIndex: 0,
    defaultOption: null,
    ecModel: null,
    dependentModels: [],
    uid: null,
    layoutMode: null,
    $constructor: function(t, e, n, i) {
        r.call(this, t, e, n, i);
        this.uid = a.getUID("ec_cpt_model");
    },
    init: function(t, e, n, i) {
        this.mergeDefaultAndTheme(t, n);
    },
    mergeDefaultAndTheme: function(t, e) {
        var n = this.layoutMode, r = n ? u.getLayoutParams(t) : {}, a = e.getTheme();
        i.merge(t, a.get(this.mainType));
        i.merge(t, this.getDefaultOption());
        n && u.mergeLayoutParam(t, r, n);
    },
    mergeOption: function(t, e) {
        i.merge(this.option, t, !0);
        var n = this.layoutMode;
        n && u.mergeLayoutParam(this.option, t, n);
    },
    optionUpdated: function(t, e) {},
    getDefaultOption: function() {
        var t = h(this);
        if (!t.defaultOption) {
            for(var e = [], n = this.constructor; n;){
                var r = n.prototype.defaultOption;
                r && e.push(r);
                n = n.superClass;
            }
            for(var a = {}, o = e.length - 1; o >= 0; o--)a = i.merge(a, e[o], !0);
            t.defaultOption = a;
        }
        return t.defaultOption;
    },
    getReferringComponents: function(t) {
        return this.ecModel.queryComponents({
            mainType: t,
            index: this.get(t + "Index", !0),
            id: this.get(t + "Id", !0)
        });
    }
});
s(d, {
    registerWhenExtend: !0
});
a.enableSubTypeDefaulter(d);
a.enableTopologicalTravel(d, function(t) {
    var e = [];
    i.each(d.getClassesByMainType(t), function(t) {
        e = e.concat(t.prototype.dependencies || []);
    });
    e = i.map(e, function(t) {
        return l(t).main;
    });
    "dataset" !== t && i.indexOf(e, "dataset") <= 0 && e.unshift("dataset");
    return e;
});
i.mixin(d, A);
var f = d;
module.exports = f;
