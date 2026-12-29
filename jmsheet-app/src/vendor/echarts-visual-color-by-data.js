import { createHashMap as i } from "./zrender-util.js";
export default function(t) {
    return {
        getTargetSeries: function(e) {
            var n = {}, r = i();
            return e.eachSeriesByType(t, function(t) {
                t.__paletteScope = n;
                r.set(t.uid, t);
            }), r;
        },
        reset: function(t, e) {
            var n = t.getRawData(), i = {}, r = t.getData();
            r.each(function(t) {
                var e = r.getRawIndex(t);
                i[e] = t;
            });
            n.each(function(e) {
                var a, o = i[e], s = null != o && r.getItemVisual(o, "color", !0), l = null != o && r.getItemVisual(o, "borderColor", !0);
                if (s && l || (a = n.getItemModel(e)), !s) {
                    var c = a.get("itemStyle.color") || t.getColorFromPalette(n.getName(e) || e + "", t.__paletteScope, n.count());
                    null != o && r.setItemVisual(o, "color", c);
                }
                if (!l) {
                    var u = a.get("itemStyle.borderColor");
                    null != o && r.setItemVisual(o, "borderColor", u);
                }
            });
        }
    };
};
