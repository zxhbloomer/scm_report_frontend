function n(t) {
    return t instanceof Array || (t = [
        t,
        t
    ]), t;
}
export default  function(t) {
    t.eachSeriesByType("graph", function(t) {
        var e = t.getGraph(), i = t.getEdgeData(), r = n(t.get("edgeSymbol")), a = n(t.get("edgeSymbolSize")), o = "lineStyle.color".split("."), s = "lineStyle.opacity".split(".");
        i.setVisual("fromSymbol", r && r[0]);
        i.setVisual("toSymbol", r && r[1]);
        i.setVisual("fromSymbolSize", a && a[0]);
        i.setVisual("toSymbolSize", a && a[1]);
        i.setVisual("color", t.get(o));
        i.setVisual("opacity", t.get(s));
        i.each(function(t) {
            var r = i.getItemModel(t), a = e.getEdgeByIndex(t), l = n(r.getShallow("symbol", !0)), c = n(r.getShallow("symbolSize", !0)), u = r.get(o), A = r.get(s);
            switch(u){
                case "source":
                    u = a.node1.getVisual("color");
                    break;
                case "target":
                    u = a.node2.getVisual("color");
            }
            l[0] && a.setVisual("fromSymbol", l[0]);
            l[1] && a.setVisual("toSymbol", l[1]);
            c[0] && a.setVisual("fromSymbolSize", c[0]);
            c[1] && a.setVisual("toSymbolSize", c[1]);
            a.setVisual("color", u);
            a.setVisual("opacity", A);
        });
    });
};
