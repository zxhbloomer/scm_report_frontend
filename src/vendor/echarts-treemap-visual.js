import i from './echarts-visual-mapping.js';
import * as r from './zrender-color-util.js';
import * as a from './zrender-util.js';

// ECharts treemap visual: propagate inherited visual styles and map child colors.
const o = a.isArray;
const s = {
    seriesType: "treemap",
    reset: function(t, e, n, i) {
        var r = t.getData().tree.root;
        r.isRemoved() || l(r, {}, t.getViewRoot().getAncestors(), t);
    }
};
function l(t, e, n, o) {
    var s = t.getModel(), u = t.getLayout();
    if (u && !u.invisible && u.isInView) {
        var h, d = t.getModel("itemStyle"), f = function(t, e, n) {
            var i = a.extend({}, e), r = n.designatedVisualItemStyle;
            return a.each([
                "color",
                "colorAlpha",
                "colorSaturation"
            ], function(n) {
                r[n] = e[n];
                var a = t.get(n);
                r[n] = null;
                null != a && (i[n] = a);
            }), i;
        }(d, e, o), p = d.get("borderColor"), g = d.get("borderColorSaturation");
        null != g && (p = function(t, e) {
            return null != e ? r.modifyHSL(e, null, null, t) : null;
        }(g, h = c(f)));
        t.setVisual("borderColor", p);
        var v = t.viewChildren;
        if (v && v.length) {
            var m = function(t, e, n, r, a, o) {
                if (!o || !o.length) return;
                var s = A(e, "color") || null != a.color && "none" !== a.color && (A(e, "colorAlpha") || A(e, "colorSaturation"));
                if (!s) return;
                var l = e.get("visualMin"), c = e.get("visualMax"), u = n.dataExtent.slice();
                null != l && l < u[0] && (u[0] = l);
                null != c && c > u[1] && (u[1] = c);
                var h = e.get("colorMappingBy"), d = {
                    type: s.name,
                    dataExtent: u,
                    visual: s.range
                };
                "color" !== d.type || "index" !== h && "id" !== h ? d.mappingMethod = "linear" : (d.mappingMethod = "category", d.loop = !0);
                var f = new i(d);
                return f.__drColorMappingBy = h, f;
            }(0, s, u, 0, f, v);
            a.each(v, function(t, e) {
                if (t.depth >= n.length || t === n[t.depth]) {
                    var i = function(t, e, n, i, r, o) {
                        var s = a.extend({}, e);
                        if (r) {
                            var l = r.type, c = "color" === l && r.__drColorMappingBy, u = "index" === c ? i : "id" === c ? o.mapIdToIndex(n.getId()) : n.getValue(t.get("visualDimension"));
                            s[l] = r.mapValueToVisual(u);
                        }
                        return s;
                    }(s, f, t, e, m, o);
                    l(t, i, n, o);
                }
            });
        } else h = c(f), t.setVisual("color", h);
    }
}
function c(t) {
    var e = u(t, "color");
    if (e) {
        var n = u(t, "colorAlpha"), i = u(t, "colorSaturation");
        return i && (e = r.modifyHSL(e, null, null, i)), n && (e = r.modifyAlpha(e, n)), e;
    }
}
function u(t, e) {
    var n = t[e];
    if (null != n && "none" !== n) return n;
}
function A(t, e) {
    var n = t.get(e);
    return o(n) && n.length ? {
        name: e,
        range: n
    } : null;
}
export default s;
