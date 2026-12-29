var n = [
    "lineStyle",
    "normal",
    "opacity"
], i = {
    seriesType: "parallel",
    reset: function(t, e, i) {
        var r = t.getModel("itemStyle"), a = t.getModel("lineStyle"), o = e.get("color"), s = a.get("color") || r.get("color") || o[t.seriesIndex % o.length], l = t.get("inactiveOpacity"), c = t.get("activeOpacity"), u = t.getModel("lineStyle").getLineStyle(), A = t.coordinateSystem, h = t.getData(), d = {
            normal: u.opacity,
            active: c,
            inactive: l
        };
        return h.setVisual("color", s), {
            progress: function(t, e) {
                A.eachActiveState(e, function(t, i) {
                    var r = d[t];
                    if ("normal" === t && e.hasItemOption) {
                        var a = e.getItemModel(i).get(n, !0);
                        null != a && (r = a);
                    }
                    e.setItemVisual(i, "opacity", r);
                }, t.start, t.end);
            }
        };
    }
};
export default  i;
