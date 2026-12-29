export default  function(t) {
    var e = {};
    t.eachSeriesByType("graph", function(t) {
        var n = t.getCategoriesData(), i = t.getData(), r = {};
        n.each(function(i) {
            var a = n.getName(i);
            r["ec-" + a] = i;
            var o = n.getItemModel(i), s = o.get("itemStyle.color") || t.getColorFromPalette(a, e);
            n.setItemVisual(i, "color", s);
            for(var l = [
                "opacity",
                "symbol",
                "symbolSize",
                "symbolKeepAspect"
            ], c = 0; c < l.length; c++){
                var u = o.getShallow(l[c], !0);
                null != u && n.setItemVisual(i, l[c], u);
            }
        });
        n.count() && i.each(function(t) {
            var e = i.getItemModel(t).getShallow("category");
            if (null != e) {
                "string" == typeof e && (e = r["ec-" + e]);
                for(var a = [
                    "color",
                    "opacity",
                    "symbol",
                    "symbolSize",
                    "symbolKeepAspect"
                ], o = 0; o < a.length; o++)null == i.getItemVisual(t, a[o], !0) && i.setItemVisual(t, a[o], n.getItemVisual(e, a[o]));
            }
        });
    });
};
