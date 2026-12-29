import * as i from "./zrender-util.js";
import * as r from "./echarts-data-normalization.js";
export default function(t) {
    !function(t) {
        if (t.parallel) return;
        var e = !1;
        i.each(t.series, function(t) {
            t && "parallel" === t.type && (e = !0);
        });
        e && (t.parallel = [
            {}
        ]);
    }(t);
    (function(t) {
        var e = r.normalizeToArray(t.parallelAxis);
        i.each(e, function(e) {
            if (i.isObject(e)) {
                var n = e.parallelIndex || 0, a = r.normalizeToArray(t.parallel)[n];
                a && a.parallelAxisDefault && i.merge(e, a.parallelAxisDefault, !1);
            }
        });
    })(t);
};
