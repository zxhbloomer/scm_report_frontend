import detectLarge from "./echarts-pipeline-large-detect.js";
var i = {
    seriesType: "lines",
    plan: detectLarge(),
    reset: function(t) {
        var e = t.coordinateSystem, n = t.get("polyline"), i = t.pipelineContext.large;
        return {
            progress: function(r, a) {
                var o = [];
                if (i) {
                    var s, l = r.end - r.start;
                    if (n) {
                        for(var c = 0, u = r.start; u < r.end; u++)c += t.getLineCoordsCount(u);
                        s = new Float32Array(l + 2 * c);
                    } else s = new Float32Array(4 * l);
                    var A = 0, h = [];
                    for(u = r.start; u < r.end; u++){
                        var d = t.getLineCoords(u, o);
                        n && (s[A++] = d);
                        for(var f = 0; f < d; f++)h = e.dataToPoint(o[f], !1, h), s[A++] = h[0], s[A++] = h[1];
                    }
                    a.setLayout("linesPoints", s);
                } else for(u = r.start; u < r.end; u++){
                    var p = a.getItemModel(u), g = (d = t.getLineCoords(u, o), []);
                    if (n) for(var v = 0; v < d; v++)g.push(e.dataToPoint(o[v]));
                    else {
                        g[0] = e.dataToPoint(o[0]);
                        g[1] = e.dataToPoint(o[1]);
                        var m = p.get("lineStyle.curveness");
                        +m && (g[2] = [
                            (g[0][0] + g[1][0]) / 2 - (g[0][1] - g[1][1]) * m,
                            (g[0][1] + g[1][1]) / 2 - (g[1][0] - g[0][0]) * m
                        ]);
                    }
                    a.setItemLayout(u, g);
                }
            }
        };
    }
};
export default i;
