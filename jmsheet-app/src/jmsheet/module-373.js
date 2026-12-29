require("./module-51.js").__DEV__;
var i = require("./module-3.js"), r = require("./module-1213.js"), a = require("./module-38.js").parsePercent, o = require("./module-110.js"), s = o.createScaleByModel, l = o.niceScaleExtent, c = require("./module-109.js"), u = require("./module-117.js").getStackedDimension;
function A(t, e) {
    var n = this, r = n.getAngleAxis(), a = n.getRadiusAxis();
    if (r.scale.setExtent(1 / 0, -1 / 0), a.scale.setExtent(1 / 0, -1 / 0), t.eachSeries(function(t) {
        if (t.coordinateSystem === n) {
            var e = t.getData();
            i.each(e.mapDimension("radius", !0), function(t) {
                a.scale.unionExtentFromData(e, u(e, t));
            });
            i.each(e.mapDimension("angle", !0), function(t) {
                r.scale.unionExtentFromData(e, u(e, t));
            });
        }
    }), l(r.scale, r.model), l(a.scale, a.model), "category" === r.type && !r.onBand) {
        var o = r.getExtent(), s = 360 / r.scale.count();
        r.inverse ? o[1] += s : o[1] -= s;
        r.setExtent(o[0], o[1]);
    }
}
function h(t, e) {
    if (t.type = e.get("type"), t.scale = s(e), t.onBand = e.get("boundaryGap") && "category" === t.type, t.inverse = e.get("inverse"), "angleAxis" === e.mainType) {
        t.inverse ^= e.get("clockwise");
        var n = e.get("startAngle");
        t.setExtent(n, n + (t.inverse ? -360 : 360));
    }
    e.axis = t;
    t.model = e;
}
require("./module-1216.js");
var d = {
    dimensions: r.prototype.dimensions,
    create: function(t, e) {
        var n = [];
        return t.eachComponent("polar", function(t, o) {
            var s = new r(o);
            s.update = A;
            var l = s.getRadiusAxis(), c = s.getAngleAxis(), u = t.findAxisModel("radiusAxis"), d = t.findAxisModel("angleAxis");
            h(l, u);
            h(c, d);
            (function(t, e, n) {
                var r = e.get("center"), o = n.getWidth(), s = n.getHeight();
                t.cx = a(r[0], o);
                t.cy = a(r[1], s);
                var l = t.getRadiusAxis(), c = Math.min(o, s) / 2, u = e.get("radius");
                null == u ? u = [
                    0,
                    "100%"
                ] : i.isArray(u) || (u = [
                    0,
                    u
                ]);
                u = [
                    a(u[0], c),
                    a(u[1], c)
                ];
                l.inverse ? l.setExtent(u[1], u[0]) : l.setExtent(u[0], u[1]);
            })(s, t, e);
            n.push(s);
            t.coordinateSystem = s;
            s.model = t;
        }), t.eachSeries(function(e) {
            if ("polar" === e.get("coordinateSystem")) {
                var n = t.queryComponents({
                    mainType: "polar",
                    index: e.get("polarIndex"),
                    id: e.get("polarId")
                })[0];
                e.coordinateSystem = n.coordinateSystem;
            }
        }), n;
    }
};
c.register("polar", d);
