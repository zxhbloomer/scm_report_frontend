import { makeInner as i } from "./echarts-data-normalization.js";
export default function() {
    var t = i();
    return function(e) {
        var n = t(e), i = e.pipelineContext, r = n.large, a = n.progressiveRender, o = n.large = i && i.large, s = n.progressiveRender = i && i.progressiveRender;
        return !!(r ^ o || a ^ s) && "reset";
    };
};
