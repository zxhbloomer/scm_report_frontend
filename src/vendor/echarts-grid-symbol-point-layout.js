import { map as i } from "./zrender-util.js";
import r from "./echarts-pipeline-large-detect.js";
import { isDimensionStacked as a } from "./echarts-data-stack.js";
export default function(t) {
    return {
        seriesType: t,
        plan: r(),
        reset: function(t) {
            var e = t.getData(), n = t.coordinateSystem, r = t.pipelineContext.large;
            if (n) {
                var o = i(n.dimensions, function(t) {
                    return e.mapDimension(t);
                }).slice(0, 2), s = o.length, l = e.getCalculationInfo("stackResultDimension");
                return a(e, o[0]) && (o[0] = l), a(e, o[1]) && (o[1] = l), s && {
                    progress: function(t, e) {
                        for(var i = t.end - t.start, a = r && new Float32Array(i * s), l = t.start, c = 0, u = [], A = []; l < t.end; l++){
                            var h;
                            if (1 === s) {
                                var d = e.get(o[0], l);
                                h = !isNaN(d) && n.dataToPoint(d, null, A);
                            } else {
                                d = u[0] = e.get(o[0], l);
                                var f = u[1] = e.get(o[1], l);
                                h = !isNaN(d) && !isNaN(f) && n.dataToPoint(u, null, A);
                            }
                            r ? (a[c++] = h ? h[0] : NaN, a[c++] = h ? h[1] : NaN) : e.setItemLayout(l, h && h.slice() || [
                                NaN,
                                NaN
                            ]);
                        }
                        r && e.setLayout("symbolPoints", a);
                    }
                };
            }
        }
    };
};
