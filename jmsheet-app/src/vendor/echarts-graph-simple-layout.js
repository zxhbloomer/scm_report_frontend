import * as i from "./zrender-vector2.js";
import * as r from "./zrender-util.js";
import { getCurvenessForEdge as a } from "./echarts-graph-curveness.js";
function o(t, e) {
    t.eachEdge(function(t, n) {
        var o = r.retrieve3(t.getModel().get("lineStyle.curveness"), -a(t, e, n, !0), 0), s = i.clone(t.node1.getLayout()), l = i.clone(t.node2.getLayout()), c = [
            s,
            l
        ];
        +o && c.push([
            (s[0] + l[0]) / 2 - (s[1] - l[1]) * o,
            (s[1] + l[1]) / 2 - (l[0] - s[0]) * o
        ]);
        t.setLayout(c);
    });
}
export const simpleLayout = function(t) {
    var e = t.coordinateSystem;
    if (!e || "view" === e.type) {
        var n = t.getGraph();
        n.eachNode(function(t) {
            var e = t.getModel();
            t.setLayout([
                +e.get("x"),
                +e.get("y")
            ]);
        });
        o(n, t);
    }
};
export const simpleLayoutEdge = o;
