import { isFunction as i } from "./zrender-util.js";
export default function(t, e, n) {
    return {
        seriesType: t,
        performRawSeries: !0,
        reset: function(t, r, a) {
            var o = t.getData(), s = t.get("symbol"), l = t.get("symbolSize"), c = t.get("symbolKeepAspect"), u = t.get("symbolRotate"), A = i(s), h = i(l), d = i(u), f = A || h || d, p = !A && s ? s : e, g = h ? null : l;
            if (o.setVisual({
                legendSymbol: n || p,
                symbol: p,
                symbolSize: g,
                symbolKeepAspect: c,
                symbolRotate: u
            }), !r.isSeriesFiltered(t)) return {
                dataEach: o.hasItemOption || f ? function(e, n) {
                    if (f) {
                        var i = t.getRawValue(n), r = t.getDataParams(n);
                        A && e.setItemVisual(n, "symbol", s(i, r));
                        h && e.setItemVisual(n, "symbolSize", l(i, r));
                        d && e.setItemVisual(n, "symbolRotate", u(i, r));
                    }
                    if (e.hasItemOption) {
                        var a = e.getItemModel(n), o = a.getShallow("symbol", !0), c = a.getShallow("symbolSize", !0), p = a.getShallow("symbolRotate", !0), g = a.getShallow("symbolKeepAspect", !0);
                        null != o && e.setItemVisual(n, "symbol", o);
                        null != c && e.setItemVisual(n, "symbolSize", c);
                        null != p && e.setItemVisual(n, "symbolRotate", p);
                        null != g && e.setItemVisual(n, "symbolKeepAspect", g);
                    }
                } : null
            };
        }
    };
};
