function n(t) {
    return t instanceof Array || (t = [
        t,
        t
    ]), t;
}
var i = "lineStyle.opacity".split("."), r = {
    seriesType: "lines",
    reset: function(t, e, r) {
        var a = n(t.get("symbol")), o = n(t.get("symbolSize")), s = t.getData();
        return s.setVisual("fromSymbol", a && a[0]), s.setVisual("toSymbol", a && a[1]), s.setVisual("fromSymbolSize", o && o[0]), s.setVisual("toSymbolSize", o && o[1]), s.setVisual("opacity", t.get(i)), {
            dataEach: s.hasItemOption ? function(t, e) {
                var r = t.getItemModel(e), a = n(r.getShallow("symbol", !0)), o = n(r.getShallow("symbolSize", !0)), s = r.get(i);
                a[0] && t.setItemVisual(e, "fromSymbol", a[0]);
                a[1] && t.setItemVisual(e, "toSymbol", a[1]);
                o[0] && t.setItemVisual(e, "fromSymbolSize", o[0]);
                o[1] && t.setItemVisual(e, "toSymbolSize", o[1]);
                t.setItemVisual(e, "opacity", s);
            } : null
        };
    }
};
export default  r;
