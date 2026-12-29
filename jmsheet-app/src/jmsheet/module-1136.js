var i = require("./module-32.js"), r = require("./module-3.js"), a = require("./module-116.js");
function o(t, e) {
    i.Group.call(this);
    var n = new i.Polygon, r = new i.Polyline, a = new i.Text;
    this.add(n);
    this.add(r);
    this.add(a);
    this.highDownOnUpdate = function(t, e) {
        "emphasis" === e ? (r.ignore = r.hoverIgnore, a.ignore = a.hoverIgnore) : (r.ignore = r.normalIgnore, a.ignore = a.normalIgnore);
    };
    this.updateData(t, e, !0);
}
var s = o.prototype, l = [
    "itemStyle",
    "opacity"
];
s.updateData = function(t, e, n) {
    var a = this.childAt(0), o = t.hostModel, s = t.getItemModel(e), c = t.getItemLayout(e), u = t.getItemModel(e).get(l);
    u = null == u ? 1 : u;
    a.useStyle({});
    n ? (a.setShape({
        points: c.points
    }), a.setStyle({
        opacity: 0
    }), i.initProps(a, {
        style: {
            opacity: u
        }
    }, o, e)) : i.updateProps(a, {
        style: {
            opacity: u
        },
        shape: {
            points: c.points
        }
    }, o, e);
    var A = s.getModel("itemStyle"), h = t.getItemVisual(e, "color");
    a.setStyle(r.defaults({
        lineJoin: "round",
        fill: h
    }, A.getItemStyle([
        "opacity"
    ])));
    a.hoverStyle = A.getModel("emphasis").getItemStyle();
    this._updateLabel(t, e);
    i.setHoverStyle(this);
};
s._updateLabel = function(t, e) {
    var n = this.childAt(1), r = this.childAt(2), a = t.hostModel, o = t.getItemModel(e), s = t.getItemLayout(e).label, l = t.getItemVisual(e, "color");
    i.updateProps(n, {
        shape: {
            points: s.linePoints || s.linePoints
        }
    }, a, e);
    i.updateProps(r, {
        style: {
            x: s.x,
            y: s.y
        }
    }, a, e);
    r.attr({
        rotation: s.rotation,
        origin: [
            s.x,
            s.y
        ],
        z2: 10
    });
    var c = o.getModel("label"), u = o.getModel("emphasis.label"), A = o.getModel("labelLine"), h = o.getModel("emphasis.labelLine");
    l = t.getItemVisual(e, "color");
    i.setLabelStyle(r.style, r.hoverStyle = {}, c, u, {
        labelFetcher: t.hostModel,
        labelDataIndex: e,
        defaultText: t.getName(e),
        autoColor: l,
        useInsideStyle: !!s.inside
    }, {
        textAlign: s.textAlign,
        textVerticalAlign: s.verticalAlign
    });
    r.ignore = r.normalIgnore = !c.get("show");
    r.hoverIgnore = !u.get("show");
    n.ignore = n.normalIgnore = !A.get("show");
    n.hoverIgnore = !h.get("show");
    n.setStyle({
        stroke: l
    });
    n.setStyle(A.getModel("lineStyle").getLineStyle());
    n.hoverStyle = h.getModel("lineStyle").getLineStyle();
};
r.inherits(o, i.Group);
var c = a.extend({
    type: "funnel",
    render: function(t, e, n) {
        var i = t.getData(), r = this._data, a = this.group;
        i.diff(r).add(function(t) {
            var e = new o(i, t);
            i.setItemGraphicEl(t, e);
            a.add(e);
        }).update(function(t, e) {
            var n = r.getItemGraphicEl(e);
            n.updateData(i, t);
            a.add(n);
            i.setItemGraphicEl(t, n);
        }).remove(function(t) {
            var e = r.getItemGraphicEl(t);
            a.remove(e);
        }).execute();
        this._data = i;
    },
    remove: function() {
        this.group.removeAll();
        this._data = null;
    },
    dispose: function() {}
});
module.exports = c;
