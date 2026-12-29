import * as i from "./zrender-util.js";
import s from "./echarts-option-backward-compat.js";
import { normalizeToArray as l } from "./echarts-data-normalization.js";
var r = i.each, a = i.isArray, o = i.isObject;
function c(t) {
    r(u, function(e) {
        e[0] in t && !(e[1] in t) && (t[e[1]] = t[e[0]]);
    });
}
var u = [
    [
        "x",
        "left"
    ],
    [
        "y",
        "top"
    ],
    [
        "x2",
        "right"
    ],
    [
        "y2",
        "bottom"
    ]
], A = [
    "grid",
    "geo",
    "parallel",
    "legend",
    "toolbox",
    "title",
    "visualMap",
    "dataZoom",
    "timeline"
];
export default function(t, e) {
    s(t, e);
    t.series = l(t.series);
    r(t.series, function(t) {
        if (o(t)) {
            var e = t.type;
            if ("line" === e) null != t.clipOverflow && (t.clip = t.clipOverflow);
            else if ("pie" === e || "gauge" === e) null != t.clockWise && (t.clockwise = t.clockWise);
            else if ("gauge" === e) {
                var n = function(t, e) {
                    e = e.split(",");
                    for(var n = t, i = 0; i < e.length && null != (n = n && n[e[i]]); i++);
                    return n;
                }(t, "pointer.color");
                null != n && function(t, e, n, i) {
                    e = e.split(",");
                    for(var r, a = t, o = 0; o < e.length - 1; o++)null == a[r = e[o]] && (a[r] = {}), a = a[r];
                    (i || null == a[e[o]]) && (a[e[o]] = n);
                }(t, "itemStyle.color", n);
            }
            c(t);
        }
    });
    t.dataRange && (t.visualMap = t.dataRange);
    r(A, function(e) {
        var n = t[e];
        n && (a(n) || (n = [
            n
        ]), r(n, function(t) {
            c(t);
        }));
    });
};
