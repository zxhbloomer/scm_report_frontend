import * as i from "./zrender-util.js";
import * as r from "./echarts-data-normalization.js";
var a = i.each, o = i.isObject, s = [
    "areaStyle",
    "lineStyle",
    "nodeStyle",
    "linkStyle",
    "chordStyle",
    "label",
    "labelLine"
];
function l(t) {
    var e = t && t.itemStyle;
    if (e) for(var n = 0, r = s.length; n < r; n++){
        var a = s[n], o = e.normal, l = e.emphasis;
        o && o[a] && (t[a] = t[a] || {}, t[a].normal ? i.merge(t[a].normal, o[a]) : t[a].normal = o[a], o[a] = null);
        l && l[a] && (t[a] = t[a] || {}, t[a].emphasis ? i.merge(t[a].emphasis, l[a]) : t[a].emphasis = l[a], l[a] = null);
    }
}
function c(t, e, n) {
    if (t && t[e] && (t[e].normal || t[e].emphasis)) {
        var r = t[e].normal, a = t[e].emphasis;
        r && (n ? (t[e].normal = t[e].emphasis = null, i.defaults(t[e], r)) : t[e] = r);
        a && (t.emphasis = t.emphasis || {}, t.emphasis[e] = a);
    }
}
function u(t) {
    c(t, "itemStyle");
    c(t, "lineStyle");
    c(t, "areaStyle");
    c(t, "label");
    c(t, "labelLine");
    c(t, "upperLabel");
    c(t, "edgeLabel");
}
function A(t, e) {
    var n = o(t) && t[e], i = o(n) && n.textStyle;
    if (i) for(var a = 0, s = r.TEXT_STYLE_OPTIONS.length; a < s; a++){
        e = r.TEXT_STYLE_OPTIONS[a];
        i.hasOwnProperty(e) && (n[e] = i[e]);
    }
}
function h(t) {
    t && (u(t), A(t, "label"), t.emphasis && A(t.emphasis, "label"));
}
function d(t) {
    return i.isArray(t) ? t : t ? [
        t
    ] : [];
}
function f(t) {
    return (i.isArray(t) ? t[0] : t) || {};
}
export default function(t, e) {
    a(d(t.series), function(t) {
        o(t) && function(t) {
            if (o(t)) {
                l(t);
                u(t);
                A(t, "label");
                A(t, "upperLabel");
                A(t, "edgeLabel");
                t.emphasis && (A(t.emphasis, "label"), A(t.emphasis, "upperLabel"), A(t.emphasis, "edgeLabel"));
                (n = t.markPoint) && (l(n), h(n));
                (r = t.markLine) && (l(r), h(r));
                var e = t.markArea;
                e && h(e);
                var n, r, a = t.data;
                if ("graph" === t.type) {
                    a = a || t.nodes;
                    var s = t.links || t.edges;
                    if (s && !i.isTypedArray(s)) for(var d = 0; d < s.length; d++)h(s[d]);
                    i.each(t.categories, function(t) {
                        u(t);
                    });
                }
                if (a && !i.isTypedArray(a)) for(d = 0; d < a.length; d++)h(a[d]);
                if ((n = t.markPoint) && n.data) {
                    var f = n.data;
                    for(d = 0; d < f.length; d++)h(f[d]);
                }
                if ((r = t.markLine) && r.data) {
                    var p = r.data;
                    for(d = 0; d < p.length; d++)i.isArray(p[d]) ? (h(p[d][0]), h(p[d][1])) : h(p[d]);
                }
                "gauge" === t.type ? (A(t, "axisLabel"), A(t, "title"), A(t, "detail")) : "treemap" === t.type ? (c(t.breadcrumb, "itemStyle"), i.each(t.levels, function(t) {
                    u(t);
                })) : "tree" === t.type && u(t.leaves);
            }
        }(t);
    });
    var n = [
        "xAxis",
        "yAxis",
        "radiusAxis",
        "angleAxis",
        "singleAxis",
        "parallelAxis",
        "radar"
    ];
    e && n.push("valueAxis", "categoryAxis", "logAxis", "timeAxis");
    a(n, function(e) {
        a(d(t[e]), function(t) {
            t && (A(t, "axisLabel"), A(t.axisPointer, "label"));
        });
    });
    a(d(t.parallel), function(t) {
        var e = t && t.parallelAxisDefault;
        A(e, "axisLabel");
        A(e && e.axisPointer, "label");
    });
    a(d(t.calendar), function(t) {
        c(t, "itemStyle");
        A(t, "dayLabel");
        A(t, "monthLabel");
        A(t, "yearLabel");
    });
    a(d(t.radar), function(t) {
        A(t, "name");
    });
    a(d(t.geo), function(t) {
        o(t) && (h(t), a(d(t.regions), function(t) {
            h(t);
        }));
    });
    a(d(t.timeline), function(t) {
        h(t);
        c(t, "label");
        c(t, "itemStyle");
        c(t, "controlStyle", !0);
        var e = t.data;
        i.isArray(e) && i.each(e, function(t) {
            i.isObject(t) && (c(t, "label"), c(t, "itemStyle"));
        });
    });
    a(d(t.toolbox), function(t) {
        c(t, "iconStyle");
        a(t.feature, function(t) {
            c(t, "iconStyle");
        });
    });
    A(f(t.axisPointer), "label");
    A(f(t.tooltip).axisPointer, "label");
};
