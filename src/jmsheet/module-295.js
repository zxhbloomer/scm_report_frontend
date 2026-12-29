require("./module-51.js").__DEV__;
var i = require("./module-3.js"), r = i.each, a = i.createHashMap, o = require("./module-359.js"), s = require("./module-1089.js"), l = require("./module-1094.js"), c = require("./module-66.js"), u = {
    geoJSON: s,
    svg: l
}, A = {
    load: function(t, e, n) {
        var i, o = [], s = a(), l = a(), A = d(t);
        return r(A, function(a) {
            var c = u[a.type].load(t, a, n);
            r(c.regions, function(t) {
                var n = t.name;
                e && e.hasOwnProperty(n) && (t = t.cloneShallow(n = e[n]));
                o.push(t);
                s.set(n, t);
                l.set(n, t.center);
            });
            var A = c.boundingRect;
            A && (i ? i.union(A) : i = A.clone());
        }), {
            regions: o,
            regionsMap: s,
            nameCoordMap: l,
            boundingRect: i || new c(0, 0, 0, 0)
        };
    },
    makeGraphic: h("makeGraphic"),
    removeGraphic: h("removeGraphic")
};
function h(t) {
    return function(e, n) {
        var i = d(e), a = [];
        return r(i, function(i) {
            var r = u[i.type][t];
            r && a.push(r(e, i, n));
        }), a;
    };
}
function d(t) {
    return o.retrieveMap(t) || [];
}
module.exports = A;
