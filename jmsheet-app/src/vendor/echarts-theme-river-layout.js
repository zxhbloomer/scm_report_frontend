import * as i from "./zrender-util.js";
import * as r from "./echarts-number-util.js";
function a(t, e, n) {
    if (t.count()) for(var r, a = e.coordinateSystem, o = e.getLayerSeries(), s = t.mapDimension("single"), l = t.mapDimension("value"), c = i.map(o, function(e) {
        return i.map(e.indices, function(e) {
            var n = a.dataToPoint(t.get(s, e));
            return n[1] = t.get(l, e), n;
        });
    }), u = function(t) {
        for(var e = t.length, n = t[0].length, i = [], r = [], a = 0, o = {}, s = 0; s < n; ++s){
            for(var l = 0, c = 0; l < e; ++l)c += t[l][s][1];
            c > a && (a = c);
            i.push(c);
        }
        for(var u = 0; u < n; ++u)r[u] = (a - i[u]) / 2;
        a = 0;
        for(var A = 0; A < n; ++A){
            var h = i[A] + r[A];
            h > a && (a = h);
        }
        return o.y0 = r, o.max = a, o;
    }(c), A = u.y0, h = n / u.max, d = o.length, f = o[0].indices.length, p = 0; p < f; ++p){
        r = A[p] * h;
        t.setItemLayout(o[0].indices[p], {
            layerIndex: 0,
            x: c[0][p][0],
            y0: r,
            y: c[0][p][1] * h
        });
        for(var g = 1; g < d; ++g)r += c[g - 1][p][1] * h, t.setItemLayout(o[g].indices[p], {
            layerIndex: g,
            x: c[g][p][0],
            y0: r,
            y: c[g][p][1] * h
        });
    }
}
export default function(t, e) {
    t.eachSeriesByType("themeRiver", function(t) {
        var e = t.getData(), n = t.coordinateSystem, i = {}, o = n.getRect();
        i.rect = o;
        var s = t.get("boundaryGap"), l = n.getAxis();
        (i.boundaryGap = s, "horizontal" === l.orient) ? (s[0] = r.parsePercent(s[0], o.height), s[1] = r.parsePercent(s[1], o.height), a(e, t, o.height - s[0] - s[1])) : (s[0] = r.parsePercent(s[0], o.width), s[1] = r.parsePercent(s[1], o.width), a(e, t, o.width - s[0] - s[1]));
        e.setLayout("layoutInfo", i);
    });
};
