var i = require("./module-3.js"), r = require("./module-32.js"), a = "none", o = "ancestor", s = "self";
function l(t, e, n) {
    r.Group.call(this);
    var i = new r.Sector({
        z2: 2
    });
    i.seriesIndex = e.seriesIndex;
    var a = new r.Text({
        z2: 4,
        silent: t.getModel("label").get("silent")
    });
    function o() {
        a.ignore = a.hoverIgnore;
    }
    function s() {
        a.ignore = a.normalIgnore;
    }
    this.add(i);
    this.add(a);
    this.updateData(!0, t, "normal", e, n);
    this.on("emphasis", o).on("normal", s).on("mouseover", o).on("mouseout", s);
}
var c = l.prototype;
c.updateData = function(t, e, n, a, o) {
    this.node = e;
    e.piece = this;
    a = a || this._seriesModel;
    o = o || this._ecModel;
    var s = this.childAt(0);
    s.dataIndex = e.dataIndex;
    var l = e.getModel(), c = e.getLayout(), u = i.extend({}, c);
    u.label = null;
    var A = function(t, e, n) {
        var r = t.getVisual("color"), a = t.getVisual("visualMeta");
        a && 0 !== a.length || (r = null);
        var o = t.getModel("itemStyle").get("color");
        if (o) return o;
        if (r) return r;
        if (0 === t.depth) return n.option.color[0];
        var s = n.option.color.length;
        o = n.option.color[function(t) {
            var e = t;
            for(; e.depth > 1;)e = e.parentNode;
            var n = t.getAncestors()[0];
            return i.indexOf(n.children, e);
        }(t) % s];
        return o;
    }(e, 0, o);
    !function(t, e, n) {
        var i = e.getData();
        i.setItemVisual(t.dataIndex, "color", n);
    }(e, a, A);
    var h, d = l.getModel("itemStyle").getItemStyle();
    if ("normal" === n) h = d;
    else {
        var f = l.getModel(n + ".itemStyle").getItemStyle();
        h = i.merge(f, d);
    }
    h = i.defaults({
        lineJoin: "bevel",
        fill: h.fill || A
    }, h);
    t ? (s.setShape(u), s.shape.r = c.r0, r.updateProps(s, {
        shape: {
            r: c.r
        }
    }, a, e.dataIndex), s.useStyle(h)) : "object" == typeof h.fill && h.fill.type || "object" == typeof s.style.fill && s.style.fill.type ? (r.updateProps(s, {
        shape: u
    }, a), s.useStyle(h)) : r.updateProps(s, {
        shape: u,
        style: h
    }, a);
    this._updateLabel(a, A, n);
    var p = l.getShallow("cursor");
    if (p && s.attr("cursor", p), t) {
        var g = a.getShallow("highlightPolicy");
        this._initEvents(s, e, a, g);
    }
    this._seriesModel = a || this._seriesModel;
    this._ecModel = o || this._ecModel;
    r.setHoverStyle(this);
};
c.onEmphasis = function(t) {
    var e = this;
    this.node.hostTree.root.eachNode(function(n) {
        var i, r, l;
        n.piece && (e.node === n ? n.piece.updateData(!1, n, "emphasis") : (i = n, r = e.node, (l = t) !== a && (l === s ? i === r : l === o ? i === r || i.isAncestorOf(r) : i === r || i.isDescendantOf(r)) ? n.piece.childAt(0).trigger("highlight") : t !== a && n.piece.childAt(0).trigger("downplay")));
    });
};
c.onNormal = function() {
    this.node.hostTree.root.eachNode(function(t) {
        t.piece && t.piece.updateData(!1, t, "normal");
    });
};
c.onHighlight = function() {
    this.updateData(!1, this.node, "highlight");
};
c.onDownplay = function() {
    this.updateData(!1, this.node, "downplay");
};
c._updateLabel = function(t, e, n) {
    var a = this.node.getModel(), o = a.getModel("label"), s = "normal" === n || "emphasis" === n ? o : a.getModel(n + ".label"), l = a.getModel("emphasis.label"), c = s.get("formatter") ? n : "normal", u = i.retrieve(t.getFormattedLabel(this.node.dataIndex, c, null, null, "label"), this.node.name);
    !1 === S("show") && (u = "");
    var A = this.node.getLayout(), h = s.get("minAngle");
    null == h && (h = o.get("minAngle"));
    h = h / 180 * Math.PI;
    var d = A.endAngle - A.startAngle;
    null != h && Math.abs(d) < h && (u = "");
    var f = this.childAt(1);
    r.setLabelStyle(f.style, f.hoverStyle || {}, o, l, {
        defaultText: s.getShallow("show") ? u : null,
        autoColor: e,
        useInsideStyle: !0
    });
    var p, g = (A.startAngle + A.endAngle) / 2, v = Math.cos(g), m = Math.sin(g), y = S("position"), w = S("distance") || 0, b = S("align");
    "outside" === y ? (p = A.r + w, b = g > Math.PI / 2 ? "right" : "left") : b && "center" !== b ? "left" === b ? (p = A.r0 + w, g > Math.PI / 2 && (b = "right")) : "right" === b && (p = A.r - w, g > Math.PI / 2 && (b = "left")) : (p = (A.r + A.r0) / 2, b = "center");
    f.attr("style", {
        text: u,
        textAlign: b,
        textVerticalAlign: S("verticalAlign") || "middle",
        opacity: S("opacity")
    });
    var x = p * v + A.cx, B = p * m + A.cy;
    f.attr("position", [
        x,
        B
    ]);
    var C = S("rotate"), _ = 0;
    function S(t) {
        var e = s.get(t);
        return null == e ? o.get(t) : e;
    }
    "radial" === C ? (_ = -g) < -Math.PI / 2 && (_ += Math.PI) : "tangential" === C ? (_ = Math.PI / 2 - g) > Math.PI / 2 ? _ -= Math.PI : _ < -Math.PI / 2 && (_ += Math.PI) : "number" == typeof C && (_ = C * Math.PI / 180);
    f.attr("rotation", _);
};
c._initEvents = function(t, e, n, i) {
    t.off("mouseover").off("mouseout").off("emphasis").off("normal");
    var r = this, a = function() {
        r.onEmphasis(i);
    }, o = function() {
        r.onNormal();
    };
    n.isAnimationEnabled() && t.on("mouseover", a).on("mouseout", o).on("emphasis", a).on("normal", o).on("downplay", function() {
        r.onDownplay();
    }).on("highlight", function() {
        r.onHighlight();
    });
};
i.inherits(l, r.Group);
var u = l;
module.exports = u;
