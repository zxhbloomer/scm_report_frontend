var i = require("./module-23.js"), r = require("./module-3.js"), a = require("./module-32.js"), o = require("./module-519.js"), s = "__seriesMapHighDown", l = "__seriesMapCallKey", c = i.extendChartView({
    type: "map",
    render: function(t, e, n, i) {
        if (!i || "mapToggleSelect" !== i.type || i.from !== this.uid) {
            var r = this.group;
            if (r.removeAll(), !t.getHostGeoModel()) {
                if (i && "geoRoam" === i.type && "series" === i.componentType && i.seriesId === t.id) (a = this._mapDraw) && r.add(a.group);
                else if (t.needsDrawMap) {
                    var a = this._mapDraw || new o(n, !0);
                    r.add(a.group);
                    a.draw(t, e, n, this, i);
                    this._mapDraw = a;
                } else this._mapDraw && this._mapDraw.remove(), this._mapDraw = null;
                t.get("showLegendSymbol") && e.getComponent("legend") && this._renderSymbols(t, e, n);
            }
        }
    },
    remove: function() {
        this._mapDraw && this._mapDraw.remove();
        this._mapDraw = null;
        this.group.removeAll();
    },
    dispose: function() {
        this._mapDraw && this._mapDraw.remove();
        this._mapDraw = null;
    },
    _renderSymbols: function(t, e, n) {
        var i = t.originalData, o = this.group;
        i.each(i.mapDimension("value"), function(e, n) {
            if (!isNaN(e)) {
                var c = i.getItemLayout(n);
                if (c && c.point) {
                    var h = c.point, d = c.offset, f = new a.Circle({
                        style: {
                            fill: t.getData().getVisual("color")
                        },
                        shape: {
                            cx: h[0] + 9 * d,
                            cy: h[1],
                            r: 3
                        },
                        silent: !0,
                        z2: 8 + (d ? 0 : a.Z2_EMPHASIS_LIFT + 1)
                    });
                    if (!d) {
                        var p = t.mainSeries.getData(), g = i.getName(n), v = p.indexOfName(g), m = i.getItemModel(n), y = m.getModel("label"), w = m.getModel("emphasis.label"), b = p.getItemGraphicEl(v), x = r.retrieve2(t.getFormattedLabel(v, "normal"), g), B = r.retrieve2(t.getFormattedLabel(v, "emphasis"), x), C = b[s], _ = Math.random();
                        if (!C) {
                            C = b[s] = {};
                            var S = r.curry(u, !0), k = r.curry(u, !1);
                            b.on("mouseover", S).on("mouseout", k).on("emphasis", S).on("normal", k);
                        }
                        b[l] = _;
                        r.extend(C, {
                            recordVersion: _,
                            circle: f,
                            labelModel: y,
                            hoverLabelModel: w,
                            emphasisText: B,
                            normalText: x
                        });
                        A(C, !1);
                    }
                    o.add(f);
                }
            }
        });
    }
});
function u(t) {
    var e = this[s];
    e && e.recordVersion === this[l] && A(e, t);
}
function A(t, e) {
    var n = t.circle, i = t.labelModel, r = t.hoverLabelModel, o = t.emphasisText, s = t.normalText;
    e ? (n.style.extendFrom(a.setTextStyle({}, r, {
        text: r.get("show") ? o : null
    }, {
        isRectText: !0,
        useInsideStyle: !1
    }, !0)), n.__mapOriginalZ2 = n.z2, n.z2 += a.Z2_EMPHASIS_LIFT) : (a.setTextStyle(n.style, i, {
        text: i.get("show") ? s : null,
        textPosition: i.getShallow("position") || "bottom"
    }, {
        isRectText: !0,
        useInsideStyle: !1
    }), n.dirty(!1), null != n.__mapOriginalZ2 && (n.z2 = n.__mapOriginalZ2, n.__mapOriginalZ2 = null));
}
module.exports = c;
