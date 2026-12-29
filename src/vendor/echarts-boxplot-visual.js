var n = [
    "itemStyle",
    "borderColor"
];
export default  function(t, e) {
    var i = t.get("color");
    t.eachRawSeriesByType("boxplot", function(e) {
        var r = i[e.seriesIndex % i.length], a = e.getData();
        a.setVisual({
            legendSymbol: "roundRect",
            color: e.get(n) || r
        });
        t.isSeriesFiltered(e) || a.each(function(t) {
            var e = a.getItemModel(t);
            a.setItemVisual(t, {
                color: e.get(n, !0)
            });
        });
    });
};
