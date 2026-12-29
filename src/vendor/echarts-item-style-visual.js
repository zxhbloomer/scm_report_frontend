import i from "../vendor/zrender-gradient.js";
import { isFunction as r } from "../vendor/zrender-util.js";
var a = {
    createOnAllSeries: !0,
    performRawSeries: !0,
    reset: function(t, e) {
        var n = t.getData(), a = (t.visualColorAccessPath || "itemStyle.color").split("."), o = t.get(a), s = !r(o) || o instanceof i ? null : o;
        o && !s || (o = t.getColorFromPalette(t.name, null, e.getSeriesCount()));
        n.setVisual("color", o);
        var l = (t.visualBorderColorAccessPath || "itemStyle.borderColor").split("."), c = t.get(l);
        if (n.setVisual("borderColor", c), !e.isSeriesFiltered(t)) {
            s && n.each(function(e) {
                n.setItemVisual(e, "color", s(t.getDataParams(e)));
            });
            return {
                dataEach: n.hasItemOption ? function(t, e) {
                    var n = t.getItemModel(e), i = n.get(a, !0), r = n.get(l, !0);
                    null != i && t.setItemVisual(e, "color", i);
                    null != r && t.setItemVisual(e, "borderColor", r);
                } : null
            };
        }
    }
};
export default a;
