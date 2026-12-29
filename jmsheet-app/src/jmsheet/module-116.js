var i = require("./module-3.js").each, r = require("./module-172.js"), a = require("./module-235.js"), o = require("./module-130.js"), s = require("./module-47.js"), l = require("./module-32.js"), c = require("./module-358.js").createTask, u = require("./module-199.js"), A = s.makeInner(), h = u();
function d() {
    this.group = new r;
    this.uid = a.getUID("viewChart");
    this.renderTask = c({
        plan: v,
        reset: m
    });
    this.renderTask.context = {
        view: this
    };
}
d.prototype = {
    type: "chart",
    init: function(t, e) {},
    render: function(t, e, n, i) {},
    highlight: function(t, e, n, i) {
        g(t.getData(), i, "emphasis");
    },
    downplay: function(t, e, n, i) {
        g(t.getData(), i, "normal");
    },
    remove: function(t, e) {
        this.group.removeAll();
    },
    dispose: function() {},
    incrementalPrepareRender: null,
    incrementalRender: null,
    updateTransform: null,
    filterForExposedEvent: null
};
var f = d.prototype;
function p(t, e, n) {
    if (t && (t.trigger(e, n), t.isGroup && !l.isHighDownDispatcher(t))) for(var i = 0, r = t.childCount(); i < r; i++)p(t.childAt(i), e, n);
}
function g(t, e, n) {
    var r = s.queryDataIndex(t, e), a = e && null != e.highlightKey ? l.getHighlightDigit(e.highlightKey) : null;
    null != r ? i(s.normalizeToArray(r), function(e) {
        p(t.getItemGraphicEl(e), n, a);
    }) : t.eachItemGraphicEl(function(t) {
        p(t, n, a);
    });
}
function v(t) {
    return h(t.model);
}
function m(t) {
    var e = t.model, n = t.ecModel, i = t.api, r = t.payload, a = e.pipelineContext.progressiveRender, o = t.view, s = r && A(r).updateMethod, l = a ? "incrementalPrepareRender" : s && o[s] ? s : "render";
    return "render" !== l && o[l](e, n, i, r), y[l];
}
f.updateView = f.updateLayout = f.updateVisual = function(t, e, n, i) {
    this.render(t, e, n, i);
};
o.enableClassExtend(d, [
    "dispose"
]);
o.enableClassManagement(d, {
    registerWhenExtend: !0
});
d.markUpdateMethod = function(t, e) {
    A(t).updateMethod = e;
};
var y = {
    incrementalPrepareRender: {
        progress: function(t, e) {
            e.view.incrementalRender(t, e.model, e.ecModel, e.api, e.payload);
        }
    },
    render: {
        forceFirstProgress: !0,
        progress: function(t, e) {
            e.view.render(e.model, e.ecModel, e.api, e.payload);
        }
    }
}, w = d;
module.exports = w;
