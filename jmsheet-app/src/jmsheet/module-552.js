var i = require("./module-23.js"), r = require("./module-3.js"), a = require("./module-299.js"), o = require("./module-179.js"), s = i.PRIORITY.VISUAL.COMPONENT;
function l(t, e, n, i) {
    for(var r = e.targetVisuals[i], a = o.prepareVisualTypes(r), s = {
        color: t.getData().getVisual("color")
    }, l = 0, c = a.length; l < c; l++){
        var u = a[l], A = r["opacity" === u ? "__alphaForOpacity" : u];
        A && A.applyVisual(n, h, d);
    }
    return s.color;
    function h(t) {
        return s[t];
    }
    function d(t, e) {
        s[t] = e;
    }
}
i.registerVisual(s, {
    createOnAllSeries: !0,
    reset: function(t, e) {
        var n = [];
        return e.eachComponent("visualMap", function(e) {
            var i = t.pipelineContext;
            !e.isTargetSeries(t) || i && i.large || n.push(a.incrementalApplyVisual(e.stateList, e.targetVisuals, r.bind(e.getValueState, e), e.getDataDimension(t.getData())));
        }), n;
    }
});
i.registerVisual(s, {
    createOnAllSeries: !0,
    reset: function(t, e) {
        var n = t.getData(), i = [];
        e.eachComponent("visualMap", function(e) {
            if (e.isTargetSeries(t)) {
                var a = e.getVisualMeta(r.bind(l, null, t, e)) || {
                    stops: [],
                    outerColors: []
                }, o = e.getDataDimension(n), s = n.getDimensionInfo(o);
                null != s && (a.dimension = s.index, i.push(a));
            }
        });
        t.getData().setVisual("visualMeta", i);
    }
});
