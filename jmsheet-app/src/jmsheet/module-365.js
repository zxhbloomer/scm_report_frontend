require("./module-51.js").__DEV__;
var i = require("./module-23.js"), r = require("./module-3.js"), a = require("./module-1096.js"), o = require("./module-61.js"), s = require("./module-38.js"), l = require("./module-295.js"), c = require("./module-359.js");
function u(t, e) {
    var n = t.get("boundingCoords");
    if (null != n) {
        var i = n[0], r = n[1];
        isNaN(i[0]) || isNaN(i[1]) || isNaN(r[0]) || isNaN(r[1]) || this.setBoundingRect(i[0], i[1], r[0] - i[0], r[1] - i[1]);
    }
    var a, l = this.getBoundingRect(), c = t.get("layoutCenter"), u = t.get("layoutSize"), A = e.getWidth(), h = e.getHeight(), d = l.width / l.height * this.aspectScale, f = !1;
    if (c && u && (c = [
        s.parsePercent(c[0], A),
        s.parsePercent(c[1], h)
    ], u = s.parsePercent(u, Math.min(A, h)), isNaN(c[0]) || isNaN(c[1]) || isNaN(u) || (f = !0)), f) {
        var p = {};
        d > 1 ? (p.width = u, p.height = u / d) : (p.height = u, p.width = u * d);
        p.y = c[1] - p.height / 2;
        p.x = c[0] - p.width / 2;
    } else (a = t.getBoxLayoutParams()).aspect = d, p = o.getLayoutRect(a, {
        width: A,
        height: h
    });
    this.setViewRect(p.x, p.y, p.width, p.height);
    this.setCenter(t.get("center"));
    this.setZoom(t.get("zoom"));
}
function A(t, e) {
    r.each(e.get("geoCoord"), function(e, n) {
        t.addGeoCoord(n, e);
    });
}
var h = {
    dimensions: a.prototype.dimensions,
    create: function(t, e) {
        var n = [];
        t.eachComponent("geo", function(t, i) {
            var r = t.get("map"), o = t.get("aspectScale"), s = !0, l = c.retrieveMap(r);
            l && l[0] && "svg" === l[0].type ? (null == o && (o = 1), s = !1) : null == o && (o = .75);
            var h = new a(r + i, r, t.get("nameMap"), s);
            h.aspectScale = o;
            h.zoomLimit = t.get("scaleLimit");
            n.push(h);
            A(h, t);
            t.coordinateSystem = h;
            h.model = t;
            h.resize = u;
            h.resize(t, e);
        });
        t.eachSeries(function(t) {
            if ("geo" === t.get("coordinateSystem")) {
                var e = t.get("geoIndex") || 0;
                t.coordinateSystem = n[e];
            }
        });
        var i = {};
        return t.eachSeriesByType("map", function(t) {
            if (!t.getHostGeoModel()) {
                var e = t.getMapType();
                i[e] = i[e] || [];
                i[e].push(t);
            }
        }), r.each(i, function(t, i) {
            var o = r.map(t, function(t) {
                return t.get("nameMap");
            }), s = new a(i, i, r.mergeAll(o));
            s.zoomLimit = r.retrieve.apply(null, r.map(t, function(t) {
                return t.get("scaleLimit");
            }));
            n.push(s);
            s.resize = u;
            s.aspectScale = t[0].get("aspectScale");
            s.resize(t[0], e);
            r.each(t, function(t) {
                t.coordinateSystem = s;
                A(s, t);
            });
        }), n;
    },
    getFilledRegions: function(t, e, n) {
        for(var i = (t || []).slice(), a = r.createHashMap(), o = 0; o < i.length; o++)a.set(i[o].name, i[o]);
        var s = l.load(e, n);
        return r.each(s.regions, function(t) {
            var e = t.name;
            !a.get(e) && i.push({
                name: e
            });
        }), i;
    }
};
i.registerCoordinateSystem("geo", h);
var d = h;
module.exports = d;
