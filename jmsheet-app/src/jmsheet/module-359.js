require("./module-51.js").__DEV__;
var i = require("./module-3.js"), r = i.createHashMap, a = i.isString, o = i.isArray, s = i.each, l = (i.assert, require("./module-500.js").parseXML), c = r(), u = {
    registerMap: function(t, e, n) {
        var i;
        return o(e) ? i = e : e.svg ? i = [
            {
                type: "svg",
                source: e.svg,
                specialAreas: e.specialAreas
            }
        ] : (e.geoJson && !e.features && (n = e.specialAreas, e = e.geoJson), i = [
            {
                type: "geoJSON",
                source: e,
                specialAreas: n
            }
        ]), s(i, function(t) {
            var e = t.type;
            "geoJson" === e && (e = t.type = "geoJSON");
            (0, A[e])(t);
        }), c.set(t, i);
    },
    retrieveMap: function(t) {
        return c.get(t);
    }
}, A = {
    geoJSON: function(t) {
        var e = t.source;
        t.geoJSON = a(e) ? "undefined" != typeof JSON && JSON.parse ? JSON.parse(e) : new Function("return (" + e + ");")() : e;
    },
    svg: function(t) {
        t.svgXML = l(t.source);
    }
};
module.exports = u;
