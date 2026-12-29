var i = require("./module-3.js"), r = require("./module-32.js");
exports.rectCoordAxisBuildSplitArea = function(t, e, n, a) {
    var o = n.axis;
    if (!o.scale.isBlank()) {
        var s = n.getModel("splitArea"), l = s.getModel("areaStyle"), c = l.get("color"), u = a.coordinateSystem.getRect(), A = o.getTicksCoords({
            tickModel: s,
            clamp: !0
        });
        if (A.length) {
            var h = c.length, d = t.__splitAreaColors, f = i.createHashMap(), p = 0;
            if (d) for(var g = 0; g < A.length; g++){
                var v = d.get(A[g].tickValue);
                if (null != v) {
                    p = (v + (h - 1) * g) % h;
                    break;
                }
            }
            var m = o.toGlobalCoord(A[0].coord), y = l.getAreaStyle();
            c = i.isArray(c) ? c : [
                c
            ];
            for(g = 1; g < A.length; g++){
                var w, b, x, B, C = o.toGlobalCoord(A[g].coord);
                o.isHorizontal() ? (w = m, b = u.y, x = C - w, B = u.height, m = w + x) : (w = u.x, b = m, x = u.width, m = b + (B = C - b));
                var _ = A[g - 1].tickValue;
                null != _ && f.set(_, p);
                e.add(new r.Rect({
                    anid: null != _ ? "area_" + _ : null,
                    shape: {
                        x: w,
                        y: b,
                        width: x,
                        height: B
                    },
                    style: i.defaults({
                        fill: c[p]
                    }, y),
                    silent: !0
                }));
                p = (p + 1) % h;
            }
            t.__splitAreaColors = f;
        }
    }
};
exports.rectCoordAxisHandleRemove = function(t) {
    t.__splitAreaColors = null;
};
