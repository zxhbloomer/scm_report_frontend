var i = require("./module-23.js"), r = require("./module-511.js").Polygon, a = require("./module-32.js"), o = require("./module-3.js"), s = o.bind, l = o.extend, c = require("./module-175.js"), u = i.extendChartView({
    type: "themeRiver",
    init: function() {
        this._layers = [];
    },
    render: function(t, e, n) {
        var i = t.getData(), o = this.group, u = t.getLayerSeries(), A = i.getLayout("layoutInfo"), h = A.rect, d = A.boundaryGap;
        function f(t) {
            return t.name;
        }
        o.attr("position", [
            0,
            h.y + d[0]
        ]);
        var p = new c(this._layersSeries || [], u, f, f), g = {};
        function v(e, n, s) {
            var c = this._layers;
            if ("remove" !== e) {
                for(var A, h, d, f = [], p = [], v = u[n].indices, m = 0; m < v.length; m++){
                    var y = i.getItemLayout(v[m]), w = y.x, b = y.y0, x = y.y;
                    f.push([
                        w,
                        b
                    ]);
                    p.push([
                        w,
                        b + x
                    ]);
                    A = i.getItemVisual(v[m], "color");
                }
                var B = i.getItemLayout(v[0]), C = i.getItemModel(v[m - 1]), _ = C.getModel("label"), S = _.get("margin");
                if ("add" === e) {
                    var k = g[n] = new a.Group;
                    h = new r({
                        shape: {
                            points: f,
                            stackedOnPoints: p,
                            smooth: .4,
                            stackedOnSmooth: .4,
                            smoothConstraint: !1
                        },
                        z2: 0
                    });
                    d = new a.Text({
                        style: {
                            x: B.x - S,
                            y: B.y0 + B.y / 2
                        }
                    });
                    k.add(h);
                    k.add(d);
                    o.add(k);
                    h.setClipPath(function(t, e, n) {
                        var i = new a.Rect({
                            shape: {
                                x: t.x - 10,
                                y: t.y - 10,
                                width: 0,
                                height: t.height + 20
                            }
                        });
                        return a.initProps(i, {
                            shape: {
                                width: t.width + 20,
                                height: t.height + 20
                            }
                        }, e, n), i;
                    }(h.getBoundingRect(), t, function() {
                        h.removeClipPath();
                    }));
                } else {
                    k = c[s];
                    h = k.childAt(0);
                    d = k.childAt(1);
                    o.add(k);
                    g[n] = k;
                    a.updateProps(h, {
                        shape: {
                            points: f,
                            stackedOnPoints: p
                        }
                    }, t);
                    a.updateProps(d, {
                        style: {
                            x: B.x - S,
                            y: B.y0 + B.y / 2
                        }
                    }, t);
                }
                var I = C.getModel("emphasis.itemStyle"), L = C.getModel("itemStyle");
                a.setTextStyle(d.style, _, {
                    text: _.get("show") ? t.getFormattedLabel(v[m - 1], "normal") || i.getName(v[m - 1]) : null,
                    textVerticalAlign: "middle"
                });
                h.setStyle(l({
                    fill: A
                }, L.getItemStyle([
                    "color"
                ])));
                a.setHoverStyle(h, I.getItemStyle());
            } else o.remove(c[n]);
        }
        p.add(s(v, this, "add")).update(s(v, this, "update")).remove(s(v, this, "remove")).execute();
        this._layersSeries = u;
        this._layers = g;
    },
    dispose: function() {}
});
module.exports = u;
