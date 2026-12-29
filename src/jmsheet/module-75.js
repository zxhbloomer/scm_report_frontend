var i = require("./module-3.js"), r = require("./module-74.js"), a = require("./module-47.js").makeInner, o = require("./module-130.js"), s = o.enableClassExtend, l = o.enableClassCheck, c = require("./module-1018.js"), u = require("./module-1019.js"), A = require("./module-1020.js"), h = require("./module-1033.js"), d = i.mixin, f = a();
function p(t, e, n) {
    this.parentModel = e;
    this.ecModel = n;
    this.option = t;
}
function g(t, e, n) {
    for(var i = 0; i < e.length && (!e[i] || null != (t = t && "object" == typeof t ? t[e[i]] : null)); i++);
    return null == t && n && (t = n.get(e)), t;
}
function v(t, e) {
    var n = f(t).getParent;
    return n ? n.call(t, e) : t.parentModel;
}
p.prototype = {
    constructor: p,
    init: null,
    mergeOption: function(t) {
        i.merge(this.option, t, !0);
    },
    get: function(t, e) {
        return null == t ? this.option : g(this.option, this.parsePath(t), !e && v(this, t));
    },
    getShallow: function(t, e) {
        var n = this.option, i = null == n ? n : n[t], r = !e && v(this, t);
        return null == i && r && (i = r.getShallow(t)), i;
    },
    getModel: function(t, e) {
        var n;
        return new p(null == t ? this.option : g(this.option, t = this.parsePath(t)), e = e || (n = v(this, t)) && n.getModel(t), this.ecModel);
    },
    isEmpty: function() {
        return null == this.option;
    },
    restoreData: function() {},
    clone: function() {
        return new (0, this.constructor)(i.clone(this.option));
    },
    setReadOnly: function(t) {},
    parsePath: function(t) {
        return "string" == typeof t && (t = t.split(".")), t;
    },
    customizeGetParent: function(t) {
        f(this).getParent = t;
    },
    isAnimationEnabled: function() {
        if (!r.node) {
            if (null != this.option.animation) return !!this.option.animation;
            if (this.parentModel) return this.parentModel.isAnimationEnabled();
        }
    }
};
s(p);
l(p);
d(p, c);
d(p, u);
d(p, A);
d(p, h);
var m = p;
module.exports = m;
