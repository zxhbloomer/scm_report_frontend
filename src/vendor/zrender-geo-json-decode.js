import * as i from "./zrender-util.js";
import r from "./zrender-geo-region.js";
function a(t, e, n) {
    for(var i = [], r = e[0], a = e[1], o = 0; o < t.length; o += 2){
        var s = t.charCodeAt(o) - 64, l = t.charCodeAt(o + 1) - 64;
        s = s >> 1 ^ -(1 & s);
        l = l >> 1 ^ -(1 & l);
        r = s += r;
        a = l += a;
        i.push([
            s / n,
            l / n
        ]);
    }
    return i;
}
export default function(t, e) {
    return function(t) {
        if (!t.UTF8Encoding) return t;
        var e = t.UTF8Scale;
        null == e && (e = 1024);
        for(var n = t.features, i = 0; i < n.length; i++)for(var r = n[i].geometry, o = r.coordinates, s = r.encodeOffsets, l = 0; l < o.length; l++){
            var c = o[l];
            if ("Polygon" === r.type) o[l] = a(c, s[l], e);
            else if ("MultiPolygon" === r.type) for(var u = 0; u < c.length; u++){
                var A = c[u];
                c[u] = a(A, s[l][u], e);
            }
        }
        t.UTF8Encoding = !1;
    }(t), i.map(i.filter(t.features, function(t) {
        return t.geometry && t.properties && t.geometry.coordinates.length > 0;
    }), function(t) {
        var n = t.properties, a = t.geometry, o = a.coordinates, s = [];
        "Polygon" === a.type && s.push({
            type: "polygon",
            exterior: o[0],
            interiors: o.slice(1)
        });
        "MultiPolygon" === a.type && i.each(o, function(t) {
            t[0] && s.push({
                type: "polygon",
                exterior: t[0],
                interiors: t.slice(1)
            });
        });
        var l = new r(n[e || "name"], s, n.cp);
        return l.properties = n, l;
    });
};
