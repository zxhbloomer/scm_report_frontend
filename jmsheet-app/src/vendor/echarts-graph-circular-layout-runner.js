import { circularLayout as i } from "./echarts-graph-circular-layout.js";
export default function(t) {
    t.eachSeriesByType("graph", function(t) {
        "circular" === t.get("layout") && i(t, "symbolSize");
    });
};
