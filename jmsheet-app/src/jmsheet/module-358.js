var i = require("./module-3.js"), r = (i.assert, i.isArray);
require("./module-51.js").__DEV__;
function a(t) {
    t = t || {};
    this._reset = t.reset;
    this._plan = t.plan;
    this._count = t.count;
    this._onDirty = t.onDirty;
    this._dirty = !0;
    this.context;
}
var o = a.prototype;
o.perform = function(t) {
    var e, n = this._upstream, i = t && t.skip;
    if (this._dirty && n) {
        var a = this.context;
        a.data = a.outputData = n.context.outputData;
    }
    this.__pipeline && (this.__pipeline.currentTask = this);
    this._plan && !i && (e = this._plan(this.context));
    var o, s = h(this._modBy), c = this._modDataCount || 0, u = h(t && t.modBy), A = t && t.modDataCount || 0;
    function h(t) {
        return !(t >= 1) && (t = 1), t;
    }
    s === u && c === A || (e = "reset");
    (this._dirty || "reset" === e) && (this._dirty = !1, o = function(t, e) {
        var n, i;
        t._dueIndex = t._outputDueEnd = t._dueEnd = 0;
        t._settedOutputEnd = null;
        !e && t._reset && ((n = t._reset(t.context)) && n.progress && (i = n.forceFirstProgress, n = n.progress), r(n) && !n.length && (n = null));
        t._progress = n;
        t._modBy = t._modDataCount = null;
        var a = t._downstream;
        return a && a.dirty(), i;
    }(this, i));
    this._modBy = u;
    this._modDataCount = A;
    var d = t && t.step;
    if (this._dueEnd = n ? n._outputDueEnd : this._count ? this._count(this.context) : 1 / 0, this._progress) {
        var f = this._dueIndex, p = Math.min(null != d ? this._dueIndex + d : 1 / 0, this._dueEnd);
        if (!i && (o || f < p)) {
            var g = this._progress;
            if (r(g)) for(var v = 0; v < g.length; v++)l(this, g[v], f, p, u, A);
            else l(this, g, f, p, u, A);
        }
        this._dueIndex = p;
        var m = null != this._settedOutputEnd ? this._settedOutputEnd : p;
        this._outputDueEnd = m;
    } else this._dueIndex = this._outputDueEnd = null != this._settedOutputEnd ? this._settedOutputEnd : this._dueEnd;
    return this.unfinished();
};
var s = function() {
    var t, e, n, i, r, a = {
        reset: function(l, c, u, A) {
            e = l;
            t = c;
            n = u;
            i = A;
            r = Math.ceil(i / n);
            a.next = n > 1 && i > 0 ? s : o;
        }
    };
    return a;
    function o() {
        return e < t ? e++ : null;
    }
    function s() {
        var a = e % r * n + Math.ceil(e / r), o = e >= t ? null : a < i ? a : e;
        return e++, o;
    }
}();
function l(t, e, n, i, r, a) {
    s.reset(n, i, r, a);
    t._callingProgress = e;
    t._callingProgress({
        start: n,
        end: i,
        count: i - n,
        next: s.next
    }, t.context);
}
o.dirty = function() {
    this._dirty = !0;
    this._onDirty && this._onDirty(this.context);
};
o.unfinished = function() {
    return this._progress && this._dueIndex < this._dueEnd;
};
o.pipe = function(t) {
    (this._downstream !== t || this._dirty) && (this._downstream = t, t._upstream = this, t.dirty());
};
o.dispose = function() {
    this._disposed || (this._upstream && (this._upstream._downstream = null), this._downstream && (this._downstream._upstream = null), this._dirty = !1, this._disposed = !0);
};
o.getUpstream = function() {
    return this._upstream;
};
o.getDownstream = function() {
    return this._downstream;
};
o.setOutputEnd = function(t) {
    this._outputDueEnd = this._settedOutputEnd = t;
};
exports.createTask = function(t) {
    return new a(t);
};
