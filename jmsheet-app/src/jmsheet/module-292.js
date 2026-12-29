var i = require("./module-3.js"), r = require("./module-513.js"), a = require("./module-79.js"), o = require("./module-61.js"), s = o.getLayoutParams, l = o.mergeLayoutParam, c = require("./module-504.js"), u = [
    "value",
    "category",
    "time",
    "log"
];
module.exports = function(t, e, n, o) {
    i.each(u, function(a) {
        e.extend({
            type: t + "Axis." + a,
            mergeDefaultAndTheme: function(e, r) {
                var o = this.layoutMode, c = o ? s(e) : {}, u = r.getTheme();
                i.merge(e, u.get(a + "Axis"));
                i.merge(e, this.getDefaultOption());
                e.type = n(t, e);
                o && l(e, c, o);
            },
            optionUpdated: function() {
                "category" === this.option.type && (this.__ordinalMeta = c.createByAxisModel(this));
            },
            getCategories: function(t) {
                var e = this.option;
                if ("category" === e.type) return t ? e.data : this.__ordinalMeta.categories;
            },
            getOrdinalMeta: function() {
                return this.__ordinalMeta;
            },
            defaultOption: i.mergeAll([
                {},
                r[a + "Axis"],
                o
            ], !0)
        });
    });
    a.registerSubTypeDefaulter(t + "Axis", i.curry(n, t));
};
