require("./module-51.js").__DEV__;
var i = require("./module-3.js"), r = i.createHashMap, a = (i.retrieve, i.each);
function o(t) {
    this.coordSysName = t;
    this.coordSysDims = [];
    this.axisMap = r();
    this.categoryAxisMap = r();
    this.firstCategoryDimIndex = null;
}
var s = {
    cartesian2d: function(t, e, n, i) {
        var r = t.getReferringComponents("xAxis")[0], a = t.getReferringComponents("yAxis")[0];
        e.coordSysDims = [
            "x",
            "y"
        ];
        n.set("x", r);
        n.set("y", a);
        l(r) && (i.set("x", r), e.firstCategoryDimIndex = 0);
        l(a) && (i.set("y", a), e.firstCategoryDimIndex, e.firstCategoryDimIndex = 1);
    },
    singleAxis: function(t, e, n, i) {
        var r = t.getReferringComponents("singleAxis")[0];
        e.coordSysDims = [
            "single"
        ];
        n.set("single", r);
        l(r) && (i.set("single", r), e.firstCategoryDimIndex = 0);
    },
    polar: function(t, e, n, i) {
        var r = t.getReferringComponents("polar")[0], a = r.findAxisModel("radiusAxis"), o = r.findAxisModel("angleAxis");
        e.coordSysDims = [
            "radius",
            "angle"
        ];
        n.set("radius", a);
        n.set("angle", o);
        l(a) && (i.set("radius", a), e.firstCategoryDimIndex = 0);
        l(o) && (i.set("angle", o), null == e.firstCategoryDimIndex && (e.firstCategoryDimIndex = 1));
    },
    geo: function(t, e, n, i) {
        e.coordSysDims = [
            "lng",
            "lat"
        ];
    },
    parallel: function(t, e, n, i) {
        var r = t.ecModel, o = r.getComponent("parallel", t.get("parallelIndex")), s = e.coordSysDims = o.dimensions.slice();
        a(o.parallelAxisIndex, function(t, a) {
            var o = r.getComponent("parallelAxis", t), c = s[a];
            n.set(c, o);
            l(o) && null == e.firstCategoryDimIndex && (i.set(c, o), e.firstCategoryDimIndex = a);
        });
    }
};
function l(t) {
    return "category" === t.get("type");
}
exports.getCoordSysInfoBySeries = function(t) {
    var e = t.get("coordinateSystem"), n = new o(e), i = s[e];
    if (i) return i(t, n, n.axisMap, n.categoryAxisMap), n;
};
