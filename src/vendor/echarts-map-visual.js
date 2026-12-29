export default  function(t) {
    t.eachSeriesByType("map", function(t) {
        var e = t.get("color"), n = t.getModel("itemStyle"), i = n.get("areaColor"), r = n.get("color") || e[t.seriesIndex % e.length];
        t.getData().setVisual({
            areaColor: i,
            color: r
        });
    });
};
