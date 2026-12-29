var i = require("./module-32.js"), r = require("./module-3.js");
function a(t, e, n) {
    i.Group.call(this);
    this._createPolyline(t, e, n);
}
var o = a.prototype;
o._createPolyline = function(t, e, n) {
    var r = t.getItemLayout(e), a = new i.Polyline({
        shape: {
            points: r
        }
    });
    this.add(a);
    this._updateCommonStl(t, e, n);
};
o.updateData = function(t, e, n) {
    var r = t.hostModel, a = this.childAt(0), o = {
        shape: {
            points: t.getItemLayout(e)
        }
    };
    i.updateProps(a, o, r, e);
    this._updateCommonStl(t, e, n);
};
o._updateCommonStl = function(t, e, n) {
    var a = this.childAt(0), o = t.getItemModel(e), s = t.getItemVisual(e, "color"), l = n && n.lineStyle, c = n && n.hoverLineStyle;
    n && !t.hasItemOption || (l = o.getModel("lineStyle").getLineStyle(), c = o.getModel("emphasis.lineStyle").getLineStyle());
    a.useStyle(r.defaults({
        strokeNoScale: !0,
        fill: "none",
        stroke: s
    }, l));
    a.hoverStyle = c;
    i.setHoverStyle(this);
};
o.updateLayout = function(t, e) {
    this.childAt(0).setShape("points", t.getItemLayout(e));
};
r.inherits(a, i.Group);
var s = a;
module.exports = s;
