require("./module-51.js").__DEV__;
var i = require("./module-23.js"), r = require("./module-293.js"), a = i.extendComponentView({
    type: "axis",
    _axisPointer: null,
    axisPointerClass: null,
    render: function(t, e, n, i) {
        this.axisPointerClass && r.fixValue(t);
        a.superApply(this, "render", arguments);
        o(this, t, e, n, i, !0);
    },
    updateAxisPointer: function(t, e, n, i, r) {
        o(this, t, e, n, i, !1);
    },
    remove: function(t, e) {
        var n = this._axisPointer;
        n && n.remove(e);
        a.superApply(this, "remove", arguments);
    },
    dispose: function(t, e) {
        s(this, e);
        a.superApply(this, "dispose", arguments);
    }
});
function o(t, e, n, i, o, l) {
    var c = a.getAxisPointerClass(t.axisPointerClass);
    if (c) {
        var u = r.getAxisPointerModel(e);
        u ? (t._axisPointer || (t._axisPointer = new c)).render(e, u, i, l) : s(t, i);
    }
}
function s(t, e, n) {
    var i = t._axisPointer;
    i && i.dispose(e, n);
    t._axisPointer = null;
}
var l = [];
a.registerAxisPointerClass = function(t, e) {
    l[t] = e;
};
a.getAxisPointerClass = function(t) {
    return t && l[t];
};
var c = a;
module.exports = c;
