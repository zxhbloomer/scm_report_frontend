var i = require("./module-3.js"), r = require("./module-116.js"), a = require("./module-32.js"), o = require("./module-72.js"), s = [
    "itemStyle"
], l = [
    "emphasis",
    "itemStyle"
], c = r.extend({
    type: "boxplot",
    render: function(t, e, n) {
        var i = t.getData(), r = this.group, a = this._data;
        this._data || r.removeAll();
        var o = "horizontal" === t.get("layout") ? 1 : 0;
        i.diff(a).add(function(t) {
            if (i.hasValue(t)) {
                var e = A(i.getItemLayout(t), i, t, o, !0);
                i.setItemGraphicEl(t, e);
                r.add(e);
            }
        }).update(function(t, e) {
            var n = a.getItemGraphicEl(e);
            if (i.hasValue(t)) {
                var s = i.getItemLayout(t);
                n ? h(s, n, i, t) : n = A(s, i, t, o);
                r.add(n);
                i.setItemGraphicEl(t, n);
            } else r.remove(n);
        }).remove(function(t) {
            var e = a.getItemGraphicEl(t);
            e && r.remove(e);
        }).execute();
        this._data = i;
    },
    remove: function(t) {
        var e = this.group, n = this._data;
        this._data = null;
        n && n.eachItemGraphicEl(function(t) {
            t && e.remove(t);
        });
    },
    dispose: i.noop
}), u = o.extend({
    type: "boxplotBoxPath",
    shape: {},
    buildPath: function(t, e) {
        var n = e.points, i = 0;
        for(t.moveTo(n[i][0], n[i][1]), i++; i < 4; i++)t.lineTo(n[i][0], n[i][1]);
        for(t.closePath(); i < n.length; i++)t.moveTo(n[i][0], n[i][1]), i++, t.lineTo(n[i][0], n[i][1]);
    }
});
function A(t, e, n, i, r) {
    var a = t.ends, o = new u({
        shape: {
            points: r ? d(a, i, t) : a
        }
    });
    return h(t, o, e, n, r), o;
}
function h(t, e, n, i, r) {
    var o = n.hostModel;
    (0, a[r ? "initProps" : "updateProps"])(e, {
        shape: {
            points: t.ends
        }
    }, o, i);
    var c = n.getItemModel(i), u = c.getModel(s), A = n.getItemVisual(i, "color"), h = u.getItemStyle([
        "borderColor"
    ]);
    h.stroke = A;
    h.strokeNoScale = !0;
    e.useStyle(h);
    e.z2 = 100;
    var d = c.getModel(l).getItemStyle();
    a.setHoverStyle(e, d);
}
function d(t, e, n) {
    return i.map(t, function(t) {
        return (t = t.slice())[e] = n.initBaseline, t;
    });
}
var f = c;
module.exports = f;
