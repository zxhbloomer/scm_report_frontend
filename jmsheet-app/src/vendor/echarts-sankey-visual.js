import i from "./echarts-visual-mapping.js";
import * as r from "./zrender-util.js";
export default function(t, e) {
    t.eachSeriesByType("sankey", function(t) {
        var e = t.getGraph().nodes;
        if (e.length) {
            var n = 1 / 0, a = -1 / 0;
            r.each(e, function(t) {
                var e = t.getLayout().value;
                e < n && (n = e);
                e > a && (a = e);
            });
            r.each(e, function(e) {
                var r = new i({
                    type: "color",
                    mappingMethod: "linear",
                    dataExtent: [
                        n,
                        a
                    ],
                    visual: t.get("color")
                }).mapValueToVisual(e.getLayout().value), o = e.getModel().get("itemStyle.color");
                null != o ? e.setVisual("color", o) : e.setVisual("color", r);
            });
        }
    });
};
