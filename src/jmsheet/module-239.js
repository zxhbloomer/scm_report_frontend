var i = require("./module-32.js"), r = require("./module-291.js"), a = require("./module-3.js").isObject;
function o(t) {
    this.group = new i.Group;
    this._symbolCtor = t || r;
}
var s = o.prototype;
function l(t, e, n, i) {
    return e && !isNaN(e[0]) && !isNaN(e[1]) && !(i.isIgnore && i.isIgnore(n)) && !(i.clipShape && !i.clipShape.contain(e[0], e[1])) && "none" !== t.getItemVisual(n, "symbol");
}
function c(t) {
    return null == t || a(t) || (t = {
        isIgnore: t
    }), t || {};
}
function u(t) {
    var e = t.hostModel;
    return {
        itemStyle: e.getModel("itemStyle").getItemStyle([
            "color"
        ]),
        hoverItemStyle: e.getModel("emphasis.itemStyle").getItemStyle(),
        symbolRotate: e.get("symbolRotate"),
        symbolOffset: e.get("symbolOffset"),
        hoverAnimation: e.get("hoverAnimation"),
        labelModel: e.getModel("label"),
        hoverLabelModel: e.getModel("emphasis.label"),
        cursorStyle: e.get("cursor")
    };
}
s.updateData = function(t, e) {
    e = c(e);
    var n = this.group, r = t.hostModel, a = this._data, o = this._symbolCtor, s = u(t);
    a || n.removeAll();
    t.diff(a).add(function(i) {
        var r = t.getItemLayout(i);
        if (l(t, r, i, e)) {
            var a = new o(t, i, s);
            a.attr("position", r);
            t.setItemGraphicEl(i, a);
            n.add(a);
        }
    }).update(function(c, u) {
        var A = a.getItemGraphicEl(u), h = t.getItemLayout(c);
        l(t, h, c, e) ? (A ? (A.updateData(t, c, s), i.updateProps(A, {
            position: h
        }, r)) : (A = new o(t, c)).attr("position", h), n.add(A), t.setItemGraphicEl(c, A)) : n.remove(A);
    }).remove(function(t) {
        var e = a.getItemGraphicEl(t);
        e && e.fadeOut(function() {
            n.remove(e);
        });
    }).execute();
    this._data = t;
};
s.isPersistent = function() {
    return !0;
};
s.updateLayout = function() {
    var t = this._data;
    t && t.eachItemGraphicEl(function(e, n) {
        var i = t.getItemLayout(n);
        e.attr("position", i);
    });
};
s.incrementalPrepareUpdate = function(t) {
    this._seriesScope = u(t);
    this._data = null;
    this.group.removeAll();
};
s.incrementalUpdate = function(t, e, n) {
    function i(t) {
        t.isGroup || (t.incremental = t.useHoverLayer = !0);
    }
    n = c(n);
    for(var r = t.start; r < t.end; r++){
        var a = e.getItemLayout(r);
        if (l(e, a, r, n)) {
            var o = new this._symbolCtor(e, r, this._seriesScope);
            o.traverse(i);
            o.attr("position", a);
            this.group.add(o);
            e.setItemGraphicEl(r, o);
        }
    }
};
s.remove = function(t) {
    var e = this.group, n = this._data;
    n && t ? n.eachItemGraphicEl(function(t) {
        t.fadeOut(function() {
            e.remove(t);
        });
    }) : e.removeAll();
};
var A = o;
module.exports = A;
