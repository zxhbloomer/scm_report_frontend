import i from "./echarts-pipeline-large-detect.js";
var r = [
    "itemStyle",
    "borderColor"
], a = [
    "itemStyle",
    "borderColor0"
], o = [
    "itemStyle",
    "color"
], s = [
    "itemStyle",
    "color0"
], l = {
    seriesType: "candlestick",
    plan: i(),
    performRawSeries: !0,
    reset: function(t, e) {
        if (t.getData().setVisual({
            legendSymbol: "roundRect",
            colorP: n(1, t),
            colorN: n(-1, t),
            borderColorP: i(1, t),
            borderColorN: i(-1, t)
        }), !e.isSeriesFiltered(t)) return !t.pipelineContext.large && {
            progress: function(t, e) {
                var r;
                for(; null != (r = t.next());){
                    var a = e.getItemModel(r), o = e.getItemLayout(r).sign;
                    e.setItemVisual(r, {
                        color: n(o, a),
                        borderColor: i(o, a)
                    });
                }
            }
        };
        function n(t, e) {
            return e.get(t > 0 ? o : s);
        }
        function i(t, e) {
            return e.get(t > 0 ? r : a);
        }
    }
};
export default l;
