import * as i from "./zrender-util.js";
function r(t, e) {
    return i.map([
        "Radius",
        "Angle"
    ], function(n, i) {
        var r = this["get" + n + "Axis"](), a = e[i], o = t[i] / 2, s = "dataTo" + n, l = "category" === r.type ? r.getBandWidth() : Math.abs(r[s](a - o) - r[s](a + o));
        return "Angle" === n && (l = l * Math.PI / 180), l;
    }, this);
}
export default function(t) {
    var e = t.getRadiusAxis(), n = t.getAngleAxis(), a = e.getExtent();
    return a[0] > a[1] && a.reverse(), {
        coordSys: {
            type: "polar",
            cx: t.cx,
            cy: t.cy,
            r: a[1],
            r0: a[0]
        },
        api: {
            coord: i.bind(function(i) {
                var r = e.dataToRadius(i[0]), a = n.dataToAngle(i[1]), o = t.coordToPoint([
                    r,
                    a
                ]);
                return o.push(r, a * Math.PI / 180), o;
            }),
            size: i.bind(r, t)
        }
    };
};
