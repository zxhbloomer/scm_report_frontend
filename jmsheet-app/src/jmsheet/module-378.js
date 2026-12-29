require("./module-51.js").__DEV__;
var i = require("./module-23.js"), r = require("./module-3.js"), a = require("./module-74.js"), o = require("./module-47.js"), s = require("./module-62.js"), l = require("./module-357.js"), c = s.addCommas, u = s.encodeHTML;
function A(t) {
    o.defaultEmphasis(t, "label", [
        "show"
    ]);
}
var h = i.extendComponentModel({
    type: "marker",
    dependencies: [
        "series",
        "grid",
        "polar",
        "geo"
    ],
    init: function(t, e, n) {
        this.mergeDefaultAndTheme(t, n);
        this._mergeOption(t, n, !1, !0);
    },
    isAnimationEnabled: function() {
        if (a.node) return !1;
        var t = this.__hostSeries;
        return this.getShallow("animation") && t && t.isAnimationEnabled();
    },
    mergeOption: function(t, e) {
        this._mergeOption(t, e, !1, !1);
    },
    _mergeOption: function(t, e, n, i) {
        var a = this.constructor, o = this.mainType + "Model";
        n || e.eachSeries(function(t) {
            var n = t.get(this.mainType, !0), s = t[o];
            n && n.data ? (s ? s._mergeOption(n, e, !0) : (i && A(n), r.each(n.data, function(t) {
                t instanceof Array ? (A(t[0]), A(t[1])) : A(t);
            }), s = new a(n, this, e), r.extend(s, {
                mainType: this.mainType,
                seriesIndex: t.seriesIndex,
                name: t.name,
                createdBySelf: !0
            }), s.__hostSeries = t), t[o] = s) : t[o] = null;
        }, this);
    },
    formatTooltip: function(t, e, n, i) {
        var a = this.getData(), o = this.getRawValue(t), s = r.isArray(o) ? r.map(o, c).join(", ") : c(o), l = a.getName(t), A = u(this.name);
        return (null != o || l) && (A += "html" === i ? "<br/>" : "\n"), l && (A += u(l), null != o && (A += " : ")), null != o && (A += u(s)), A;
    },
    getData: function() {
        return this._data;
    },
    setData: function(t) {
        this._data = t;
    }
});
r.mixin(h, l);
var d = h;
module.exports = d;
