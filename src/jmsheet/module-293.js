var i = require("./module-3.js"), r = require("./module-75.js"), a = i.each, o = i.curry;
function s(t, e) {
    return "all" === t || i.isArray(t) && i.indexOf(t, e) >= 0 || t === e;
}
function l(t) {
    var e = (t.ecModel.getComponent("axisPointer") || {}).coordSysAxesInfo;
    return e && e.axesInfo[u(t)];
}
function c(t) {
    return !!t.get("handle.show");
}
function u(t) {
    return t.type + "||" + t.id;
}
exports.collect = function(t, e) {
    var n = {
        axesInfo: {},
        seriesInvolved: !1,
        coordSysAxesInfo: {},
        coordSysMap: {}
    };
    return function(t, e, n) {
        var l = e.getComponent("tooltip"), A = e.getComponent("axisPointer"), h = A.get("link", !0) || [], d = [];
        a(n.getCoordinateSystems(), function(n) {
            if (n.axisPointerEnabled) {
                var f = u(n.model), p = t.coordSysAxesInfo[f] = {};
                t.coordSysMap[f] = n;
                var g = n.model.getModel("tooltip", l);
                if (a(n.getAxes(), o(w, !1, null)), n.getTooltipAxes && l && g.get("show")) {
                    var v = "axis" === g.get("trigger"), m = "cross" === g.get("axisPointer.type"), y = n.getTooltipAxes(g.get("axisPointer.axis"));
                    (v || m) && a(y.baseAxes, o(w, !m || "cross", v));
                    m && a(y.otherAxes, o(w, "cross", !1));
                }
            }
            function w(o, l, f) {
                var v = f.model.getModel("axisPointer", A), m = v.get("show");
                if (m && ("auto" !== m || o || c(v))) {
                    null == l && (l = v.get("triggerTooltip"));
                    v = o ? function(t, e, n, o, s, l) {
                        var c = e.getModel("axisPointer"), u = {};
                        a([
                            "type",
                            "snap",
                            "lineStyle",
                            "shadowStyle",
                            "label",
                            "animation",
                            "animationDurationUpdate",
                            "animationEasingUpdate",
                            "z"
                        ], function(t) {
                            u[t] = i.clone(c.get(t));
                        });
                        u.snap = "category" !== t.type && !!l;
                        "cross" === c.get("type") && (u.type = "line");
                        var A = u.label || (u.label = {});
                        if (null == A.show && (A.show = !1), "cross" === s) {
                            var h = c.get("label.show");
                            if (A.show = null == h || h, !l) {
                                var d = u.lineStyle = c.get("crossStyle");
                                d && i.defaults(A, d.textStyle);
                            }
                        }
                        return t.model.getModel("axisPointer", new r(u, n, o));
                    }(f, g, A, e, o, l) : v;
                    var y = v.get("snap"), w = u(f.model), b = l || y || "category" === f.type, x = t.axesInfo[w] = {
                        key: w,
                        axis: f,
                        coordSys: n,
                        axisPointerModel: v,
                        triggerTooltip: l,
                        involveSeries: b,
                        snap: y,
                        useHandle: c(v),
                        seriesModels: []
                    };
                    p[w] = x;
                    t.seriesInvolved |= b;
                    var B = function(t, e) {
                        for(var n = e.model, i = e.dim, r = 0; r < t.length; r++){
                            var a = t[r] || {};
                            if (s(a[i + "AxisId"], n.id) || s(a[i + "AxisIndex"], n.componentIndex) || s(a[i + "AxisName"], n.name)) return r;
                        }
                    }(h, f);
                    if (null != B) {
                        var C = d[B] || (d[B] = {
                            axesInfo: {}
                        });
                        C.axesInfo[w] = x;
                        C.mapper = h[B].mapper;
                        x.linkGroup = C;
                    }
                }
            }
        });
    }(n, t, e), n.seriesInvolved && function(t, e) {
        e.eachSeries(function(e) {
            var n = e.coordinateSystem, i = e.get("tooltip.trigger", !0), r = e.get("tooltip.show", !0);
            n && "none" !== i && !1 !== i && "item" !== i && !1 !== r && !1 !== e.get("axisPointer.show", !0) && a(t.coordSysAxesInfo[u(n.model)], function(t) {
                var i = t.axis;
                n.getAxis(i.dim) === i && (t.seriesModels.push(e), null == t.seriesDataCount && (t.seriesDataCount = 0), t.seriesDataCount += e.getData().count());
            });
        }, this);
    }(n, t), n;
};
exports.fixValue = function(t) {
    var e = l(t);
    if (e) {
        var n = e.axisPointerModel, i = e.axis.scale, r = n.option, a = n.get("status"), o = n.get("value");
        null != o && (o = i.parse(o));
        var s = c(n);
        null == a && (r.status = s ? "show" : "hide");
        var u = i.getExtent().slice();
        u[0] > u[1] && u.reverse();
        (null == o || o > u[1]) && (o = u[1]);
        o < u[0] && (o = u[0]);
        r.value = o;
        s && (r.status = e.axis.scale.isBlank() ? "hide" : "show");
    }
};
exports.getAxisInfo = l;
exports.getAxisPointerModel = function(t) {
    var e = l(t);
    return e && e.axisPointerModel;
};
exports.makeKey = u;
