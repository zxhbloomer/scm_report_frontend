export default  function(t) {
    var e = t.findComponents({
        mainType: "legend"
    });
    e && e.length && t.eachSeriesByType("graph", function(t) {
        var n = t.getCategoriesData(), i = t.getGraph().data, r = n.mapArray(n.getName);
        i.filterSelf(function(t) {
            var n = i.getItemModel(t).getShallow("category");
            if (null != n) {
                "number" == typeof n && (n = r[n]);
                for(var a = 0; a < e.length; a++)if (!e[a].isSelected(n)) return !1;
            }
            return !0;
        });
    }, this);
};
