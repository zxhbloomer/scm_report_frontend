import * as i from "./zrender-util.js";
function r(t) {
    return !isNaN(t[0]) && !isNaN(t[1]);
}
function a(t) {
    return [
        t.cx,
        t.cy
    ];
}
export default function(t) {
    t.eachSeriesByType("radar", function(t) {
        var e = t.getData(), n = [], o = t.coordinateSystem;
        if (o) {
            var s = o.getIndicatorAxes();
            i.each(s, function(t, i) {
                e.each(e.mapDimension(s[i].dim), function(t, e) {
                    n[e] = n[e] || [];
                    var s = o.dataToPoint(t, i);
                    n[e][i] = r(s) ? s : a(o);
                });
            });
            e.each(function(t) {
                var s = i.find(n[t], function(t) {
                    return r(t);
                }) || a(o);
                n[t].push(s.slice());
                e.setItemLayout(t, n[t]);
            });
        }
    });
};
