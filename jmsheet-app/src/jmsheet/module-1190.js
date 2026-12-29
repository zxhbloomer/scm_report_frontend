var i = require("./module-3.js"), r = require("./module-47.js").makeInner, a = require("./module-293.js"), o = require("./module-537.js"), s = i.each, l = i.curry, c = r();
function u(t, e, n, r, a) {
    var o = t.axis;
    if (!o.scale.isBlank() && o.containData(e)) if (t.involveSeries) {
        var l = function(t, e) {
            var n = e.axis, i = n.dim, r = t, a = [], o = Number.MAX_VALUE, l = -1;
            return s(e.seriesModels, function(e, c) {
                var u, A, h = e.getData().mapDimension(i, !0);
                if (e.getAxisTooltipData) {
                    var d = e.getAxisTooltipData(h, t, n);
                    A = d.dataIndices;
                    u = d.nestestValue;
                } else {
                    if (!(A = e.getData().indicesOfNearest(h[0], t, "category" === n.type ? .5 : null)).length) return;
                    u = e.getData().get(h[0], A[0]);
                }
                if (null != u && isFinite(u)) {
                    var f = t - u, p = Math.abs(f);
                    p <= o && ((p < o || f >= 0 && l < 0) && (o = p, l = f, r = u, a.length = 0), s(A, function(t) {
                        a.push({
                            seriesIndex: e.seriesIndex,
                            dataIndexInside: t,
                            dataIndex: e.getData().getRawIndex(t)
                        });
                    }));
                }
            }), {
                payloadBatch: a,
                snapToValue: r
            };
        }(e, t), c = l.payloadBatch, u = l.snapToValue;
        c[0] && null == a.seriesIndex && i.extend(a, c[0]);
        !r && t.snap && o.containData(u) && null != u && (e = u);
        n.showPointer(t, e, c, a);
        n.showTooltip(t, l, u);
    } else n.showPointer(t, e);
}
function A(t, e, n, i) {
    t[e.key] = {
        value: n,
        payloadBatch: i
    };
}
function h(t, e, n, i) {
    var r = n.payloadBatch, o = e.axis, s = o.model, l = e.axisPointerModel;
    if (e.triggerTooltip && r.length) {
        var c = e.coordSys.model, u = a.makeKey(c), A = t.map[u];
        A || (A = t.map[u] = {
            coordSysId: c.id,
            coordSysIndex: c.componentIndex,
            coordSysType: c.type,
            coordSysMainType: c.mainType,
            dataByAxis: []
        }, t.list.push(A));
        A.dataByAxis.push({
            axisDim: o.dim,
            axisIndex: s.componentIndex,
            axisType: s.type,
            axisId: s.id,
            value: i,
            valueLabelOpt: {
                precision: l.get("label.precision"),
                formatter: l.get("label.formatter")
            },
            seriesDataIndices: r.slice()
        });
    }
}
function d(t) {
    var e = t.axis.model, n = {}, i = n.axisDim = t.axis.dim;
    return n.axisIndex = n[i + "AxisIndex"] = e.componentIndex, n.axisName = n[i + "AxisName"] = e.name, n.axisId = n[i + "AxisId"] = e.id, n;
}
function f(t) {
    return !t || null == t[0] || isNaN(t[0]) || null == t[1] || isNaN(t[1]);
}
module.exports = function(t, e, n) {
    var r = t.currTrigger, a = [
        t.x,
        t.y
    ], p = t, g = t.dispatchAction || i.bind(n.dispatchAction, n), v = e.getComponent("axisPointer").coordSysAxesInfo;
    if (v) {
        f(a) && (a = o({
            seriesIndex: p.seriesIndex,
            dataIndex: p.dataIndex
        }, e).point);
        var m = f(a), y = p.axesInfo, w = v.axesInfo, b = "leave" === r || f(a), x = {}, B = {}, C = {
            list: [],
            map: {}
        }, _ = {
            showPointer: l(A, B),
            showTooltip: l(h, C)
        };
        s(v.coordSysMap, function(t, e) {
            var n = m || t.containPoint(a);
            s(v.coordSysAxesInfo[e], function(t, e) {
                var i = t.axis, r = function(t, e) {
                    for(var n = 0; n < (t || []).length; n++){
                        var i = t[n];
                        if (e.axis.dim === i.axisDim && e.axis.model.componentIndex === i.axisIndex) return i;
                    }
                }(y, t);
                if (!b && n && (!y || r)) {
                    var o = r && r.value;
                    null != o || m || (o = i.pointToData(a));
                    null != o && u(t, o, _, !1, x);
                }
            });
        });
        var S = {};
        return s(w, function(t, e) {
            var n = t.linkGroup;
            n && !B[e] && s(n.axesInfo, function(e, i) {
                var r = B[i];
                if (e !== t && r) {
                    var a = r.value;
                    n.mapper && (a = t.axis.scale.parse(n.mapper(a, d(e), d(t))));
                    S[t.key] = a;
                }
            });
        }), s(S, function(t, e) {
            u(w[e], t, _, !0, x);
        }), function(t, e, n) {
            var i = n.axesInfo = [];
            s(e, function(e, n) {
                var r = e.axisPointerModel.option, a = t[n];
                a ? (!e.useHandle && (r.status = "show"), r.value = a.value, r.seriesDataIndices = (a.payloadBatch || []).slice()) : !e.useHandle && (r.status = "hide");
                "show" === r.status && i.push({
                    axisDim: e.axis.dim,
                    axisIndex: e.axis.model.componentIndex,
                    value: r.value
                });
            });
        }(B, w, x), function(t, e, n, i) {
            if (f(e) || !t.list.length) return void i({
                type: "hideTip"
            });
            var r = ((t.list[0].dataByAxis[0] || {}).seriesDataIndices || [])[0] || {};
            i({
                type: "showTip",
                escapeConnect: !0,
                x: e[0],
                y: e[1],
                tooltipOption: n.tooltipOption,
                position: n.position,
                dataIndexInside: r.dataIndexInside,
                dataIndex: r.dataIndex,
                seriesIndex: r.seriesIndex,
                dataByCoordSys: t.list
            });
        }(C, a, t, g), function(t, e, n) {
            var r = n.getZr(), a = "axisPointerLastHighlights", o = c(r)[a] || {}, l = c(r)[a] = {};
            s(t, function(t, e) {
                var n = t.axisPointerModel.option;
                "show" === n.status && s(n.seriesDataIndices, function(t) {
                    var e = t.seriesIndex + " | " + t.dataIndex;
                    l[e] = t;
                });
            });
            var u = [], A = [];
            i.each(o, function(t, e) {
                !l[e] && A.push(t);
            });
            i.each(l, function(t, e) {
                !o[e] && u.push(t);
            });
            A.length && n.dispatchAction({
                type: "downplay",
                escapeConnect: !0,
                batch: A
            });
            u.length && n.dispatchAction({
                type: "highlight",
                escapeConnect: !0,
                batch: u
            });
        }(w, 0, n), x;
    }
};
