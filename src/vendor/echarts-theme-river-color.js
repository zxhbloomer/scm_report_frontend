import { createHashMap as i } from "./zrender-util.js";
export default function(t) {
    t.eachSeriesByType("themeRiver", function(t) {
        var e = t.getData(), n = t.getRawData(), r = t.get("color"), a = i();
        e.each(function(t) {
            a.set(e.getRawIndex(t), t);
        });
        n.each(function(i) {
            var o = n.getName(i), s = r[(t.nameMap.get(o) - 1) % r.length];
            n.setItemVisual(i, "color", s);
            var l = a.get(i);
            null != l && e.setItemVisual(l, "color", s);
        });
    });
};
