var i = require("./module-32.js"), r = require("./module-369.js");
function a(t) {
    this._ctor = t || r;
    this.group = new i.Group;
}
var o = a.prototype;
function s(t) {
    var e = t.hostModel;
    return {
        lineStyle: e.getModel("lineStyle").getLineStyle(),
        hoverLineStyle: e.getModel("emphasis.lineStyle").getLineStyle(),
        labelModel: e.getModel("label"),
        hoverLabelModel: e.getModel("emphasis.label")
    };
}
function l(t) {
    return isNaN(t[0]) || isNaN(t[1]);
}
function c(t) {
    return !l(t[0]) && !l(t[1]);
}
o.isPersistent = function() {
    return !0;
};
o.updateData = function(t) {
    var e = this, n = e.group, i = e._lineData;
    e._lineData = t;
    i || n.removeAll();
    var r = s(t);
    t.diff(i).add(function(n) {
        !function(t, e, n, i) {
            var r = e.getItemLayout(n);
            if (!c(r)) return;
            var a = new t._ctor(e, n, i);
            e.setItemGraphicEl(n, a);
            t.group.add(a);
        }(e, t, n, r);
    }).update(function(n, a) {
        !function(t, e, n, i, r, a) {
            var o = e.getItemGraphicEl(i);
            if (!c(n.getItemLayout(r))) return void t.group.remove(o);
            o ? o.updateData(n, r, a) : o = new t._ctor(n, r, a);
            n.setItemGraphicEl(r, o);
            t.group.add(o);
        }(e, i, t, a, n, r);
    }).remove(function(t) {
        n.remove(i.getItemGraphicEl(t));
    }).execute();
};
o.updateLayout = function() {
    var t = this._lineData;
    t && t.eachItemGraphicEl(function(e, n) {
        e.updateLayout(t, n);
    }, this);
};
o.incrementalPrepareUpdate = function(t) {
    this._seriesScope = s(t);
    this._lineData = null;
    this.group.removeAll();
};
o.incrementalUpdate = function(t, e) {
    function n(t) {
        t.isGroup || function(t) {
            return t.animators && t.animators.length > 0;
        }(t) || (t.incremental = t.useHoverLayer = !0);
    }
    for(var i = t.start; i < t.end; i++){
        if (c(e.getItemLayout(i))) {
            var r = new this._ctor(e, i, this._seriesScope);
            r.traverse(n);
            this.group.add(r);
            e.setItemGraphicEl(i, r);
        }
    }
};
o.remove = function() {
    this._clearIncremental();
    this._incremental = null;
    this.group.removeAll();
};
o._clearIncremental = function() {
    var t = this._incremental;
    t && t.clearDisplaybles();
};
var u = a;
module.exports = u;
