import { each as i } from "./zrender-util.js";
import * as r from "./echarts-graph-simple-layout.js";
var a = r.simpleLayout, o = r.simpleLayoutEdge;
export default function(t, e) {
    t.eachSeriesByType("graph", function(t) {
        var e = t.get("layout"), n = t.coordinateSystem;
        if (n && "view" !== n.type) {
            var r = t.getData(), s = [];
            i(n.dimensions, function(t) {
                s = s.concat(r.mapDimension(t, !0));
            });
            for(var l = 0; l < r.count(); l++){
                for(var c = [], u = !1, A = 0; A < s.length; A++){
                    var h = r.get(s[A], l);
                    isNaN(h) || (u = !0);
                    c.push(h);
                }
                u ? r.setItemLayout(l, n.dataToPoint(c)) : r.setItemLayout(l, [
                    NaN,
                    NaN
                ]);
            }
            o(r.graph, t);
        } else e && "none" !== e || a(t);
    });
};
