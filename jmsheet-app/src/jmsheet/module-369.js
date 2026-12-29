var i = require("./module-3.js"), r = require("./module-65.js"), a = require("./module-105.js"), o = require("./module-1119.js"), s = require("./module-32.js"), l = require("./module-38.js").round, c = [
    "fromSymbol",
    "toSymbol"
];
function u(t) {
    return "_" + t + "Type";
}
function A(t, e, n) {
    var r = e.getItemVisual(n, t);
    if (r && "none" !== r) {
        var o = e.getItemVisual(n, "color"), s = e.getItemVisual(n, t + "Size"), l = e.getItemVisual(n, t + "Rotate");
        i.isArray(s) || (s = [
            s,
            s
        ]);
        var c = a.createSymbol(r, -s[0] / 2, -s[1] / 2, s[0], s[1], o);
        return c.__specifiedRotation = null == l || isNaN(l) ? void 0 : +l * Math.PI / 180 || 0, c.name = t, c;
    }
}
function h(t, e) {
    t.x1 = e[0][0];
    t.y1 = e[0][1];
    t.x2 = e[1][0];
    t.y2 = e[1][1];
    t.percent = 1;
    var n = e[2];
    n ? (t.cpx1 = n[0], t.cpy1 = n[1]) : (t.cpx1 = NaN, t.cpy1 = NaN);
}
function d(t, e, n) {
    s.Group.call(this);
    this._createLine(t, e, n);
}
var f = d.prototype;
f.beforeUpdate = function() {
    var t = this, e = t.childOfName("fromSymbol"), n = t.childOfName("toSymbol"), i = t.childOfName("label");
    if (e || n || !i.ignore) {
        for(var a = 1, o = this.parent; o;)o.scale && (a /= o.scale[0]), o = o.parent;
        var s = t.childOfName("line");
        if (this.__dirty || s.__dirty) {
            var l = s.shape.percent, c = s.pointAt(0), u = s.pointAt(l), A = r.sub([], u, c);
            if (r.normalize(A, A), e) {
                if (e.attr("position", c), null == (d = e.__specifiedRotation)) {
                    var h = s.tangentAt(0);
                    e.attr("rotation", Math.PI / 2 - Math.atan2(h[1], h[0]));
                } else e.attr("rotation", d);
                e.attr("scale", [
                    a * l,
                    a * l
                ]);
            }
            if (n) {
                var d;
                if (n.attr("position", u), null == (d = n.__specifiedRotation)) {
                    h = s.tangentAt(1);
                    n.attr("rotation", -Math.PI / 2 - Math.atan2(h[1], h[0]));
                } else n.attr("rotation", d);
                n.attr("scale", [
                    a * l,
                    a * l
                ]);
            }
            if (!i.ignore) {
                var f, p, g, v;
                i.attr("position", u);
                var m = i.__labelDistance, y = m[0] * a, w = m[1] * a, b = l / 2, x = [
                    (h = s.tangentAt(b))[1],
                    -h[0]
                ], B = s.pointAt(b);
                x[1] > 0 && (x[0] = -x[0], x[1] = -x[1]);
                var C, _ = h[0] < 0 ? -1 : 1;
                if ("start" !== i.__position && "end" !== i.__position) {
                    var S = -Math.atan2(h[1], h[0]);
                    u[0] < c[0] && (S = Math.PI + S);
                    i.attr("rotation", S);
                }
                switch(i.__position){
                    case "insideStartTop":
                    case "insideMiddleTop":
                    case "insideEndTop":
                    case "middle":
                        C = -w;
                        g = "bottom";
                        break;
                    case "insideStartBottom":
                    case "insideMiddleBottom":
                    case "insideEndBottom":
                        C = w;
                        g = "top";
                        break;
                    default:
                        C = 0;
                        g = "middle";
                }
                switch(i.__position){
                    case "end":
                        f = [
                            A[0] * y + u[0],
                            A[1] * w + u[1]
                        ];
                        p = A[0] > .8 ? "left" : A[0] < -.8 ? "right" : "center";
                        g = A[1] > .8 ? "top" : A[1] < -.8 ? "bottom" : "middle";
                        break;
                    case "start":
                        f = [
                            -A[0] * y + c[0],
                            -A[1] * w + c[1]
                        ];
                        p = A[0] > .8 ? "right" : A[0] < -.8 ? "left" : "center";
                        g = A[1] > .8 ? "bottom" : A[1] < -.8 ? "top" : "middle";
                        break;
                    case "insideStartTop":
                    case "insideStart":
                    case "insideStartBottom":
                        f = [
                            y * _ + c[0],
                            c[1] + C
                        ];
                        p = h[0] < 0 ? "right" : "left";
                        v = [
                            -y * _,
                            -C
                        ];
                        break;
                    case "insideMiddleTop":
                    case "insideMiddle":
                    case "insideMiddleBottom":
                    case "middle":
                        f = [
                            B[0],
                            B[1] + C
                        ];
                        p = "center";
                        v = [
                            0,
                            -C
                        ];
                        break;
                    case "insideEndTop":
                    case "insideEnd":
                    case "insideEndBottom":
                        f = [
                            -y * _ + u[0],
                            u[1] + C
                        ];
                        p = h[0] >= 0 ? "right" : "left";
                        v = [
                            y * _,
                            -C
                        ];
                }
                i.attr({
                    style: {
                        textVerticalAlign: i.__verticalAlign || g,
                        textAlign: i.__textAlign || p
                    },
                    position: f,
                    scale: [
                        a,
                        a
                    ],
                    origin: v
                });
            }
        }
    }
};
f._createLine = function(t, e, n) {
    var r = t.hostModel, a = function(t) {
        var e = new o({
            name: "line",
            subPixelOptimize: !0
        });
        return h(e.shape, t), e;
    }(t.getItemLayout(e));
    a.shape.percent = 0;
    s.initProps(a, {
        shape: {
            percent: 1
        }
    }, r, e);
    this.add(a);
    var l = new s.Text({
        name: "label",
        lineLabelOriginalOpacity: 1
    });
    this.add(l);
    i.each(c, function(n) {
        var i = A(n, t, e);
        this.add(i);
        this[u(n)] = t.getItemVisual(e, n);
    }, this);
    this._updateCommonStl(t, e, n);
};
f.updateData = function(t, e, n) {
    var r = t.hostModel, a = this.childOfName("line"), o = t.getItemLayout(e), l = {
        shape: {}
    };
    h(l.shape, o);
    s.updateProps(a, l, r, e);
    i.each(c, function(n) {
        var i = t.getItemVisual(e, n), r = u(n);
        if (this[r] !== i) {
            this.remove(this.childOfName(n));
            var a = A(n, t, e);
            this.add(a);
        }
        this[r] = i;
    }, this);
    this._updateCommonStl(t, e, n);
};
f._updateCommonStl = function(t, e, n) {
    var r = t.hostModel, a = this.childOfName("line"), o = n && n.lineStyle, u = n && n.hoverLineStyle, A = n && n.labelModel, h = n && n.hoverLabelModel;
    if (!n || t.hasItemOption) {
        var d = t.getItemModel(e);
        o = d.getModel("lineStyle").getLineStyle();
        u = d.getModel("emphasis.lineStyle").getLineStyle();
        A = d.getModel("label");
        h = d.getModel("emphasis.label");
    }
    var f = t.getItemVisual(e, "color"), p = i.retrieve3(t.getItemVisual(e, "opacity"), o.opacity, 1);
    a.useStyle(i.defaults({
        strokeNoScale: !0,
        fill: "none",
        stroke: f,
        opacity: p
    }, o));
    a.hoverStyle = u;
    i.each(c, function(t) {
        var e = this.childOfName(t);
        e && (e.setColor(f), e.setStyle({
            opacity: p
        }));
    }, this);
    var g, v, m = A.getShallow("show"), y = h.getShallow("show"), w = this.childOfName("label");
    if ((m || y) && (g = f || "#000", null == (v = r.getFormattedLabel(e, "normal", t.dataType)))) {
        var b = r.getRawValue(e);
        v = null == b ? t.getName(e) : isFinite(b) ? l(b) : b;
    }
    var x = m ? v : null, B = y ? i.retrieve2(r.getFormattedLabel(e, "emphasis", t.dataType), v) : null, C = w.style;
    if (null != x || null != B) {
        s.setTextStyle(w.style, A, {
            text: x
        }, {
            autoColor: g
        });
        w.__textAlign = C.textAlign;
        w.__verticalAlign = C.textVerticalAlign;
        w.__position = A.get("position") || "middle";
        var _ = A.get("distance");
        i.isArray(_) || (_ = [
            _,
            _
        ]);
        w.__labelDistance = _;
    }
    w.hoverStyle = null != B ? {
        text: B,
        textFill: h.getTextColor(!0),
        fontStyle: h.getShallow("fontStyle"),
        fontWeight: h.getShallow("fontWeight"),
        fontSize: h.getShallow("fontSize"),
        fontFamily: h.getShallow("fontFamily")
    } : {
        text: null
    };
    w.ignore = !m && !y;
    s.setHoverStyle(this);
};
f.highlight = function() {
    this.trigger("emphasis");
};
f.downplay = function() {
    this.trigger("normal");
};
f.updateLayout = function(t, e) {
    this.setLinePoints(t.getItemLayout(e));
};
f.setLinePoints = function(t) {
    var e = this.childOfName("line");
    h(e.shape, t);
    e.dirty();
};
i.inherits(d, s.Group);
var p = d;
module.exports = p;
