var i = require("./module-3.js"), r = i.each, a = i.map, o = i.isFunction, s = i.createHashMap, l = i.noop, c = require("./module-358.js").createTask, u = require("./module-235.js").getUID, A = require("./module-485.js"), h = require("./module-498.js"), d = require("./module-47.js").normalizeToArray;
function f(t, e, n, i) {
    this.ecInstance = t;
    this.api = e;
    this.unfinished;
    n = this._dataProcessorHandlers = n.slice();
    i = this._visualHandlers = i.slice();
    this._allHandlers = n.concat(i);
    this._stageTaskMap = s();
}
var p = f.prototype;
function g(t, e, n, i, a) {
    var o;
    function s(t, e) {
        return t.setDirty && (!t.dirtyMap || t.dirtyMap.get(e.__pipeline.id));
    }
    a = a || {};
    r(e, function(e, r) {
        if (!a.visualType || a.visualType === e.visualType) {
            var l = t._stageTaskMap.get(e.uid), c = l.seriesTaskMap, u = l.overallTask;
            if (u) {
                var A, h = u.agentStubMap;
                h.each(function(t) {
                    s(a, t) && (t.dirty(), A = !0);
                });
                A && u.dirty();
                v(u, i);
                var d = t.getPerformArgs(u, a.block);
                h.each(function(t) {
                    t.perform(d);
                });
                o |= u.perform(d);
            } else c && c.each(function(r, l) {
                s(a, r) && r.dirty();
                var c = t.getPerformArgs(r, a.block);
                c.skip = !e.performRawSeries && n.isSeriesFiltered(r.context.model);
                v(r, i);
                o |= r.perform(c);
            });
        }
    });
    t.unfinished |= o;
}
p.restoreData = function(t, e) {
    t.restoreData(e);
    this._stageTaskMap.each(function(t) {
        var e = t.overallTask;
        e && e.dirty();
    });
};
p.getPerformArgs = function(t, e) {
    if (t.__pipeline) {
        var n = this._pipelineMap.get(t.__pipeline.id), i = n.context, r = !e && n.progressiveEnabled && (!i || i.progressiveRender) && t.__idxInPipeline > n.blockIndex ? n.step : null, a = i && i.modDataCount;
        return {
            step: r,
            modBy: null != a ? Math.ceil(a / r) : null,
            modDataCount: a
        };
    }
};
p.getPipeline = function(t) {
    return this._pipelineMap.get(t);
};
p.updateStreamModes = function(t, e) {
    var n = this._pipelineMap.get(t.uid), i = t.getData().count(), r = n.progressiveEnabled && e.incrementalPrepareRender && i >= n.threshold, a = t.get("large") && i >= t.get("largeThreshold"), o = "mod" === t.get("progressiveChunkMode") ? i : null;
    t.pipelineContext = n.context = {
        progressiveRender: r,
        modDataCount: o,
        large: a
    };
};
p.restorePipelines = function(t) {
    var e = this, n = e._pipelineMap = s();
    t.eachSeries(function(t) {
        var i = t.getProgressive(), r = t.uid;
        n.set(r, {
            id: r,
            head: null,
            tail: null,
            threshold: t.getProgressiveThreshold(),
            progressiveEnabled: i && !(t.preventIncremental && t.preventIncremental()),
            blockIndex: -1,
            step: Math.round(i || 700),
            count: 0
        });
        k(e, t, t.dataTask);
    });
};
p.prepareStageTasks = function() {
    var t = this._stageTaskMap, e = this.ecInstance.getModel(), n = this.api;
    r(this._allHandlers, function(i) {
        var a = t.get(i.uid) || t.set(i.uid, []);
        i.reset && function(t, e, n, i, r) {
            var a = n.seriesTaskMap || (n.seriesTaskMap = s()), o = e.seriesType, l = e.getTargetSeries;
            e.createOnAllSeries ? i.eachRawSeries(u) : o ? i.eachRawSeriesByType(o, u) : l && l(i, r).each(u);
            function u(n) {
                var o = n.uid, s = a.get(o) || a.set(o, c({
                    plan: x,
                    reset: B,
                    count: S
                }));
                s.context = {
                    model: n,
                    ecModel: i,
                    api: r,
                    useClearVisual: e.isVisual && !e.isLayout,
                    plan: e.plan,
                    reset: e.reset,
                    scheduler: t
                };
                k(t, n, s);
            }
            var A = t._pipelineMap;
            a.each(function(t, e) {
                A.get(e) || (t.dispose(), a.removeKey(e));
            });
        }(this, i, a, e, n);
        i.overallReset && function(t, e, n, i, a) {
            var o = n.overallTask = n.overallTask || c({
                reset: m
            });
            o.context = {
                ecModel: i,
                api: a,
                overallReset: e.overallReset,
                scheduler: t
            };
            var l = o.agentStubMap = o.agentStubMap || s(), u = e.seriesType, A = e.getTargetSeries, h = !0, d = e.modifyOutputEnd;
            u ? i.eachRawSeriesByType(u, f) : A ? A(i, a).each(f) : (h = !1, r(i.getSeries(), f));
            function f(e) {
                var n = e.uid, i = l.get(n);
                i || (i = l.set(n, c({
                    reset: y,
                    onDirty: b
                })), o.dirty());
                i.context = {
                    model: e,
                    overallProgress: h,
                    modifyOutputEnd: d
                };
                i.agent = o;
                i.__block = h;
                k(t, e, i);
            }
            var p = t._pipelineMap;
            l.each(function(t, e) {
                p.get(e) || (t.dispose(), o.dirty(), l.removeKey(e));
            });
        }(this, i, a, e, n);
    }, this);
};
p.prepareView = function(t, e, n, i) {
    var r = t.renderTask, a = r.context;
    a.model = e;
    a.ecModel = n;
    a.api = i;
    r.__block = !t.incrementalPrepareRender;
    k(this, e, r);
};
p.performDataProcessorTasks = function(t, e) {
    g(this, this._dataProcessorHandlers, t, e, {
        block: !0
    });
};
p.performVisualTasks = function(t, e, n) {
    g(this, this._visualHandlers, t, e, n);
};
p.performSeriesTasks = function(t) {
    var e;
    t.eachSeries(function(t) {
        e |= t.dataTask.perform();
    });
    this.unfinished |= e;
};
p.plan = function() {
    this._pipelineMap.each(function(t) {
        var e = t.tail;
        do {
            if (e.__block) {
                t.blockIndex = e.__idxInPipeline;
                break;
            }
            e = e.getUpstream();
        }while (e)
    });
};
var v = p.updatePayload = function(t, e) {
    "remain" !== e && (t.context.payload = e);
};
function m(t) {
    t.overallReset(t.ecModel, t.api, t.payload);
}
function y(t, e) {
    return t.overallProgress && w;
}
function w() {
    this.agent.dirty();
    this.getDownstream().dirty();
}
function b() {
    this.agent && this.agent.dirty();
}
function x(t) {
    return t.plan && t.plan(t.model, t.ecModel, t.api, t.payload);
}
function B(t) {
    t.useClearVisual && t.data.clearAllVisual();
    var e = t.resetDefines = d(t.reset(t.model, t.ecModel, t.api, t.payload));
    return e.length > 1 ? a(e, function(t, e) {
        return _(e);
    }) : C;
}
var C = _(0);
function _(t) {
    return function(e, n) {
        var i = n.data, r = n.resetDefines[t];
        if (r && r.dataEach) for(var a = e.start; a < e.end; a++)r.dataEach(i, a);
        else r && r.progress && r.progress(e, i);
    };
}
function S(t) {
    return t.data.count();
}
function k(t, e, n) {
    var i = e.uid, r = t._pipelineMap.get(i);
    !r.head && (r.head = n);
    r.tail && r.tail.pipe(n);
    r.tail = n;
    n.__idxInPipeline = r.count++;
    n.__pipeline = r;
}
function I(t) {
    L = null;
    try {
        t(M, T);
    } catch (t) {}
    return L;
}
f.wrapStageHandler = function(t, e) {
    return o(t) && (t = {
        overallReset: t,
        seriesType: I(t)
    }), t.uid = u("stageHandler"), e && (t.visualType = e), t;
};
var L, M = {}, T = {};
function D(t, e) {
    for(var n in e.prototype)t[n] = l;
}
D(M, A);
D(T, h);
M.eachSeriesByType = M.eachRawSeriesByType = function(t) {
    L = t;
};
M.eachComponent = function(t) {
    "series" === t.mainType && t.subType && (L = t.subType);
};
var F = f;
module.exports = F;
