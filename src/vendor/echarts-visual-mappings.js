import * as i from "./zrender-util.js";
import r from "./echarts-visual-mapping.js";
var a = i.each;
function o(t) {
    if (t) {
        for(var e in t)if (t.hasOwnProperty(e)) return !0;
    }
}
export const createVisualMappings = function(t, e, n) {
    var o = {};
    return a(e, function(e) {
        var s, l = o[e] = ((s = function() {}).prototype.__hidden = s.prototype, new s);
        a(t[e], function(t, a) {
            if (r.isValidType(a)) {
                var o = {
                    type: a,
                    visual: t
                };
                n && n(o, e);
                l[a] = new r(o);
                "opacity" === a && ((o = i.clone(o)).type = "colorAlpha", l.__hidden.__alphaForOpacity = new r(o));
            }
        });
    }), o;
};
export const replaceVisualOption = function(t, e, n) {
    var r;
    i.each(n, function(t) {
        e.hasOwnProperty(t) && o(e[t]) && (r = !0);
    });
    r && i.each(n, function(n) {
        e.hasOwnProperty(n) && o(e[n]) ? t[n] = i.clone(e[n]) : delete t[n];
    });
};
export const applyVisual = function(t, e, n, a, o, s) {
    var l, c = {};
    function u(t) {
        return n.getItemVisual(l, t);
    }
    function A(t, e) {
        n.setItemVisual(l, t, e);
    }
    function h(t, i) {
        l = null == s ? t : i;
        var r = n.getRawDataItem(l);
        if (!r || !1 !== r.visualMap) for(var h = a.call(o, t), d = e[h], f = c[h], p = 0, g = f.length; p < g; p++){
            var v = f[p];
            d[v] && d[v].applyVisual(t, u, A);
        }
    }
    i.each(t, function(t) {
        var n = r.prepareVisualTypes(e[t]);
        c[t] = n;
    });
    null == s ? n.each(h) : n.each([
        s
    ], h);
};
export const incrementalApplyVisual = function(t, e, n, a) {
    var o = {};
    return i.each(t, function(t) {
        var n = r.prepareVisualTypes(e[t]);
        o[t] = n;
    }), {
        progress: function(t, i) {
            function r(t) {
                return i.getItemVisual(l, t);
            }
            function s(t, e) {
                i.setItemVisual(l, t, e);
            }
            var l;
            for(null != a && (a = i.getDimension(a)); null != (l = t.next());){
                var c = i.getRawDataItem(l);
                if (!c || !1 !== c.visualMap) for(var u = null != a ? i.get(a, l, !0) : l, A = n(u), h = e[A], d = o[A], f = 0, p = d.length; f < p; f++){
                    var g = d[f];
                    h[g] && h[g].applyVisual(u, r, s);
                }
            }
        }
    };
};
