require("./module-51.js").__DEV__;
var i = require("./module-23.js"), r = require("./module-32.js"), a = require("./module-1180.js"), o = require("./module-3.js");
var s = i.extendChartView({
    type: "heatmap",
    render: function(t, e, n) {
        var i;
        e.eachComponent("visualMap", function(e) {
            e.eachTargetSeries(function(n) {
                n === t && (i = e);
            });
        });
        this.group.removeAll();
        this._incrementalDisplayable = null;
        var r = t.coordinateSystem;
        "cartesian2d" === r.type || "calendar" === r.type ? this._renderOnCartesianAndCalendar(t, n, 0, t.getData().count()) : function(t) {
            var e = t.dimensions;
            return "lng" === e[0] && "lat" === e[1];
        }(r) && this._renderOnGeo(r, t, i, n);
    },
    incrementalPrepareRender: function(t, e, n) {
        this.group.removeAll();
    },
    incrementalRender: function(t, e, n, i) {
        e.coordinateSystem && this._renderOnCartesianAndCalendar(e, i, t.start, t.end, !0);
    },
    _renderOnCartesianAndCalendar: function(t, e, n, i, a) {
        var s, l, c = t.coordinateSystem;
        if ("cartesian2d" === c.type) {
            var u = c.getAxis("x"), A = c.getAxis("y");
            s = u.getBandWidth();
            l = A.getBandWidth();
        }
        for(var h = this.group, d = t.getData(), f = "itemStyle", p = "emphasis.itemStyle", g = "label", v = "emphasis.label", m = t.getModel(f).getItemStyle([
            "color"
        ]), y = t.getModel(p).getItemStyle(), w = t.getModel(g), b = t.getModel(v), x = c.type, B = "cartesian2d" === x ? [
            d.mapDimension("x"),
            d.mapDimension("y"),
            d.mapDimension("value")
        ] : [
            d.mapDimension("time"),
            d.mapDimension("value")
        ], C = n; C < i; C++){
            var _;
            if ("cartesian2d" === x) {
                if (isNaN(d.get(B[2], C))) continue;
                var S = c.dataToPoint([
                    d.get(B[0], C),
                    d.get(B[1], C)
                ]);
                _ = new r.Rect({
                    shape: {
                        x: Math.floor(Math.round(S[0]) - s / 2),
                        y: Math.floor(Math.round(S[1]) - l / 2),
                        width: Math.ceil(s),
                        height: Math.ceil(l)
                    },
                    style: {
                        fill: d.getItemVisual(C, "color"),
                        opacity: d.getItemVisual(C, "opacity")
                    }
                });
            } else {
                if (isNaN(d.get(B[1], C))) continue;
                _ = new r.Rect({
                    z2: 1,
                    shape: c.dataToRect([
                        d.get(B[0], C)
                    ]).contentShape,
                    style: {
                        fill: d.getItemVisual(C, "color"),
                        opacity: d.getItemVisual(C, "opacity")
                    }
                });
            }
            var k = d.getItemModel(C);
            d.hasItemOption && (m = k.getModel(f).getItemStyle([
                "color"
            ]), y = k.getModel(p).getItemStyle(), w = k.getModel(g), b = k.getModel(v));
            var I = t.getRawValue(C), L = "-";
            I && null != I[2] && (L = I[2]);
            r.setLabelStyle(m, y, w, b, {
                labelFetcher: t,
                labelDataIndex: C,
                defaultText: L,
                isRectText: !0
            });
            _.setStyle(m);
            r.setHoverStyle(_, d.hasItemOption ? y : o.extend({}, y));
            _.incremental = a;
            a && (_.useHoverLayer = !0);
            h.add(_);
            d.setItemGraphicEl(C, _);
        }
    },
    _renderOnGeo: function(t, e, n, i) {
        var s = n.targetVisuals.inRange, l = n.targetVisuals.outOfRange, c = e.getData(), u = this._hmLayer || this._hmLayer || new a;
        u.blurSize = e.get("blurSize");
        u.pointSize = e.get("pointSize");
        u.minOpacity = e.get("minOpacity");
        u.maxOpacity = e.get("maxOpacity");
        var A = t.getViewRect().clone(), h = t.getRoamTransform();
        A.applyTransform(h);
        var d = Math.max(A.x, 0), f = Math.max(A.y, 0), p = Math.min(A.width + A.x, i.getWidth()), g = Math.min(A.height + A.y, i.getHeight()), v = p - d, m = g - f, y = [
            c.mapDimension("lng"),
            c.mapDimension("lat"),
            c.mapDimension("value")
        ], w = c.mapArray(y, function(e, n, i) {
            var r = t.dataToPoint([
                e,
                n
            ]);
            return r[0] -= d, r[1] -= f, r.push(i), r;
        }), b = n.getExtent(), x = "visualMap.continuous" === n.type ? function(t, e) {
            var n = t[1] - t[0];
            return e = [
                (e[0] - t[0]) / n,
                (e[1] - t[0]) / n
            ], function(t) {
                return t >= e[0] && t <= e[1];
            };
        }(b, n.option.range) : function(t, e, n) {
            var i = t[1] - t[0], r = (e = o.map(e, function(e) {
                return {
                    interval: [
                        (e.interval[0] - t[0]) / i,
                        (e.interval[1] - t[0]) / i
                    ]
                };
            })).length, a = 0;
            return function(t) {
                for(var i = a; i < r; i++)if ((o = e[i].interval)[0] <= t && t <= o[1]) {
                    a = i;
                    break;
                }
                if (i === r) for(i = a - 1; i >= 0; i--){
                    var o;
                    if ((o = e[i].interval)[0] <= t && t <= o[1]) {
                        a = i;
                        break;
                    }
                }
                return i >= 0 && i < r && n[i];
            };
        }(b, n.getPieceList(), n.option.selected);
        u.update(w, v, m, s.color.getNormalizer(), {
            inRange: s.color.getColorMapper(),
            outOfRange: l.color.getColorMapper()
        }, x);
        var B = new r.Image({
            style: {
                width: v,
                height: m,
                x: d,
                y: f,
                image: u.canvas
            },
            silent: !0
        });
        this.group.add(B);
    },
    dispose: function() {}
});
module.exports = s;
