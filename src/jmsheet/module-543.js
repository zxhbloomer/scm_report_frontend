var i = require("./module-23.js"), r = require("./module-3.js"), a = require("./module-66.js"), o = require("./module-299.js"), s = require("./module-1250.js"), l = require("./module-149.js"), c = require("./module-541.js"), u = [
    "inBrush",
    "outOfBrush"
], A = "__ecBrushSelect", h = "__ecInBrushSelectEvent", d = i.PRIORITY.VISUAL.BRUSH;
function f(t) {
    t.eachComponent({
        mainType: "brush"
    }, function(e) {
        (e.brushTargetManager = new c(e.option, t)).setInputRanges(e.areas, t);
    });
}
function p(t, e) {
    if (!t.isDisposed()) {
        var n = t.getZr();
        n[h] = !0;
        t.dispatchAction({
            type: "brushSelect",
            batch: e
        });
        n[h] = !1;
    }
}
function g(t, e, n, i) {
    for(var r = 0, a = e.length; r < a; r++){
        var o = e[r];
        if (t[o.brushType](i, n, o.selectors, o)) return !0;
    }
}
function v(t) {
    var e = t.brushSelector;
    if (r.isString(e)) {
        var n = [];
        return r.each(s, function(t, i) {
            n[i] = function(n, i, r, a) {
                var o = i.getItemLayout(n);
                return t[e](o, r, a);
            };
        }), n;
    }
    if (r.isFunction(e)) {
        var i = {};
        return r.each(s, function(t, n) {
            i[n] = e;
        }), i;
    }
    return e;
}
i.registerLayout(d, function(t, e, n) {
    t.eachComponent({
        mainType: "brush"
    }, function(t) {
        n && "takeGlobalCursor" === n.type && t.setBrushOption("brush" === n.key ? n.brushOption : {
            brushType: !1
        });
    });
    f(t);
});
i.registerVisual(d, function(t, e, n) {
    var i, a, c = [];
    t.eachComponent({
        mainType: "brush"
    }, function(e, n) {
        var l = {
            brushId: e.id,
            brushIndex: n,
            brushName: e.name,
            areas: r.clone(e.areas),
            selected: []
        };
        c.push(l);
        var A = e.option, h = A.brushLink, d = [], f = [], p = [], y = 0;
        n || (i = A.throttleType, a = A.throttleDelay);
        var w = r.map(e.areas, function(t) {
            return function(t) {
                var e = t.selectors = {};
                return r.each(s[t.brushType], function(n, i) {
                    e[i] = function(i) {
                        return n(i, e, t);
                    };
                }), t;
            }(r.defaults({
                boundingRect: m[t.brushType](t)
            }, t));
        }), b = o.createVisualMappings(e.option, u, function(t) {
            t.mappingMethod = "fixed";
        });
        function x(t) {
            return "all" === h || d[t];
        }
        function B(t) {
            return !!t.length;
        }
        r.isArray(h) && r.each(h, function(t) {
            d[t] = 1;
        });
        t.eachSeries(function(n, i) {
            var a = p[i] = [];
            "parallel" === n.subType ? function(t, e) {
                var n = t.coordinateSystem;
                y |= n.hasAxisBrushed();
                x(e) && n.eachActiveState(t.getData(), function(t, e) {
                    "active" === t && (f[e] = 1);
                });
            }(n, i) : function(n, i, a) {
                var o = v(n);
                if (!o || function(t, e) {
                    var n = t.option.seriesIndex;
                    return null != n && "all" !== n && (r.isArray(n) ? r.indexOf(n, e) < 0 : e !== n);
                }(e, i)) return;
                if (r.each(w, function(i) {
                    o[i.brushType] && e.brushTargetManager.controlSeries(i, n, t) && a.push(i);
                    y |= B(a);
                }), x(i) && B(a)) {
                    var s = n.getData();
                    s.each(function(t) {
                        g(o, a, s, t) && (f[t] = 1);
                    });
                }
            }(n, i, a);
        });
        t.eachSeries(function(t, e) {
            var n = {
                seriesId: t.id,
                seriesIndex: e,
                seriesName: t.name,
                dataIndex: []
            };
            l.selected.push(n);
            var i = v(t), r = p[e], a = t.getData(), s = x(e) ? function(t) {
                return f[t] ? (n.dataIndex.push(a.getRawIndex(t)), "inBrush") : "outOfBrush";
            } : function(t) {
                return g(i, r, a, t) ? (n.dataIndex.push(a.getRawIndex(t)), "inBrush") : "outOfBrush";
            };
            (x(e) ? y : B(r)) && o.applyVisual(u, b, a, s);
        });
    });
    (function(t, e, n, i, r) {
        if (!r) return;
        var a = t.getZr();
        if (a[h]) return;
        a[A] || (a[A] = p);
        var o = l.createOrUpdate(a, A, n, e);
        o(t, i);
    })(e, i, a, c, n);
});
var m = {
    lineX: r.noop,
    lineY: r.noop,
    rect: function(t) {
        return y(t.range);
    },
    polygon: function(t) {
        for(var e, n = t.range, i = 0, r = n.length; i < r; i++){
            e = e || [
                [
                    1 / 0,
                    -1 / 0
                ],
                [
                    1 / 0,
                    -1 / 0
                ]
            ];
            var a = n[i];
            a[0] < e[0][0] && (e[0][0] = a[0]);
            a[0] > e[0][1] && (e[0][1] = a[0]);
            a[1] < e[1][0] && (e[1][0] = a[1]);
            a[1] > e[1][1] && (e[1][1] = a[1]);
        }
        return e && y(e);
    }
};
function y(t) {
    return new a(t[0][0], t[1][0], t[0][1] - t[0][0], t[1][1] - t[1][0]);
}
exports.layoutCovers = f;
