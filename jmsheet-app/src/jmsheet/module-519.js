var i = require("./module-3.js"), r = require("./module-245.js"), a = require("./module-363.js"), o = require("./module-296.js").onIrrelevantElement, s = require("./module-32.js"), l = require("./module-295.js"), c = require("./module-235.js").getUID, u = require("./module-282.js");
function A(t) {
    var e = t.getItemStyle(), n = t.get("areaColor");
    return null != n && (e.fill = n), e;
}
function h(t, e) {
    e.eachChild(function(e) {
        i.each(e.__regions, function(n) {
            e.trigger(t.isSelected(n.name) ? "emphasis" : "normal");
        });
    });
}
function d(t, e) {
    var n = new s.Group;
    this.uid = c("ec_map_draw");
    this._controller = new r(t.getZr());
    this._controllerHost = {
        target: e ? n : null
    };
    this.group = n;
    this._updateGroup = e;
    this._mouseDownFlag;
    this._mapName;
    this._initialized;
    n.add(this._regionsGroup = new s.Group);
    n.add(this._backgroundGroup = new s.Group);
}
d.prototype = {
    constructor: d,
    draw: function(t, e, n, r, a) {
        var o = "geo" === t.mainType, l = t.getData && t.getData();
        o && e.eachComponent({
            mainType: "series",
            subType: "map"
        }, function(e) {
            l || e.getHostGeoModel() !== t || (l = e.getData());
        });
        var c = t.coordinateSystem;
        this._updateBackground(c);
        var d, f = this._regionsGroup, p = this.group, g = c.getTransformInfo(), v = !f.childAt(0) || a;
        if (v) p.transform = g.roamTransform, p.decomposeTransform(), p.dirty();
        else {
            var m = new u;
            m.transform = g.roamTransform;
            m.decomposeTransform();
            var y = {
                scale: m.scale,
                position: m.position
            };
            d = m.scale;
            s.updateProps(p, y, t);
        }
        var w = g.rawScale, b = g.rawPosition;
        f.removeAll();
        var x = [
            "itemStyle"
        ], B = [
            "emphasis",
            "itemStyle"
        ], C = [
            "label"
        ], _ = [
            "emphasis",
            "label"
        ], S = i.createHashMap();
        i.each(c.regions, function(e) {
            var n = S.get(e.name) || S.set(e.name, new s.Group), r = new s.CompoundPath({
                segmentIgnoreThreshold: 1,
                shape: {
                    paths: []
                }
            });
            n.add(r);
            var a, c = (N = t.getRegionModel(e.name) || t).getModel(x), u = N.getModel(B), h = A(c), g = A(u), m = N.getModel(C), y = N.getModel(_);
            if (l) {
                a = l.indexOfName(e.name);
                var k = l.getItemVisual(a, "color", !0);
                k && (h.fill = k);
            }
            var I = function(t) {
                return [
                    t[0] * w[0] + b[0],
                    t[1] * w[1] + b[1]
                ];
            };
            i.each(e.geometries, function(t) {
                if ("polygon" === t.type) {
                    for(var e = [], n = 0; n < t.exterior.length; ++n)e.push(I(t.exterior[n]));
                    r.shape.paths.push(new s.Polygon({
                        segmentIgnoreThreshold: 1,
                        shape: {
                            points: e
                        }
                    }));
                    for(n = 0; n < (t.interiors ? t.interiors.length : 0); ++n){
                        for(var i = t.interiors[n], a = (e = [], 0); a < i.length; ++a)e.push(I(i[a]));
                        r.shape.paths.push(new s.Polygon({
                            segmentIgnoreThreshold: 1,
                            shape: {
                                points: e
                            }
                        }));
                    }
                }
            });
            r.setStyle(h);
            r.style.strokeNoScale = !0;
            r.culling = !0;
            var L = m.get("show"), M = y.get("show"), T = l && isNaN(l.get(l.mapDimension("value"), a)), D = l && l.getItemLayout(a);
            if (o || T && (L || M) || D && D.showLabel) {
                var F, E = o ? e.name : a;
                (!l || a >= 0) && (F = t);
                var O = new s.Text({
                    position: I(e.center.slice()),
                    scale: [
                        1 / p.scale[0],
                        1 / p.scale[1]
                    ],
                    z2: 10,
                    silent: !0
                });
                if (s.setLabelStyle(O.style, O.hoverStyle = {}, m, y, {
                    labelFetcher: F,
                    labelDataIndex: E,
                    defaultText: e.name,
                    useInsideStyle: !1
                }, {
                    textAlign: "center",
                    textVerticalAlign: "middle"
                }), !v) {
                    var P = [
                        1 / d[0],
                        1 / d[1]
                    ];
                    s.updateProps(O, {
                        scale: P
                    }, t);
                }
                n.add(O);
            }
            if (l) l.setItemGraphicEl(a, n);
            else {
                var N = t.getRegionModel(e.name);
                r.eventData = {
                    componentType: "geo",
                    componentIndex: t.componentIndex,
                    geoIndex: t.componentIndex,
                    name: e.name,
                    region: N && N.option || {}
                };
            }
            (n.__regions || (n.__regions = [])).push(e);
            n.highDownSilentOnTouch = !!t.get("selectedMode");
            s.setHoverStyle(n, g);
            f.add(n);
        });
        this._updateController(t, e, n);
        (function(t, e, n, r, a) {
            n.off("click");
            n.off("mousedown");
            e.get("selectedMode") && (n.on("mousedown", function() {
                t._mouseDownFlag = !0;
            }), n.on("click", function(o) {
                if (t._mouseDownFlag) {
                    t._mouseDownFlag = !1;
                    for(var s = o.target; !s.__regions;)s = s.parent;
                    if (s) {
                        var l = {
                            type: ("geo" === e.mainType ? "geo" : "map") + "ToggleSelect",
                            batch: i.map(s.__regions, function(t) {
                                return {
                                    name: t.name,
                                    from: a.uid
                                };
                            })
                        };
                        l[e.mainType + "Id"] = e.id;
                        r.dispatchAction(l);
                        h(e, n);
                    }
                }
            }));
        })(this, t, f, n, r);
        h(t, f);
    },
    remove: function() {
        this._regionsGroup.removeAll();
        this._backgroundGroup.removeAll();
        this._controller.dispose();
        this._mapName && l.removeGraphic(this._mapName, this.uid);
        this._mapName = null;
        this._controllerHost = {};
    },
    _updateBackground: function(t) {
        var e = t.map;
        this._mapName !== e && i.each(l.makeGraphic(e, this.uid), function(t) {
            this._backgroundGroup.add(t);
        }, this);
        this._mapName = e;
    },
    _updateController: function(t, e, n) {
        var r = t.coordinateSystem, s = this._controller, l = this._controllerHost;
        l.zoomLimit = t.get("scaleLimit");
        l.zoom = r.getZoom();
        s.enable(t.get("roam") || !1);
        var c = t.mainType;
        function u() {
            var e = {
                type: "geoRoam",
                componentType: c
            };
            return e[c + "Id"] = t.id, e;
        }
        s.off("pan").on("pan", function(t) {
            this._mouseDownFlag = !1;
            a.updateViewOnPan(l, t.dx, t.dy);
            n.dispatchAction(i.extend(u(), {
                dx: t.dx,
                dy: t.dy
            }));
        }, this);
        s.off("zoom").on("zoom", function(t) {
            if (this._mouseDownFlag = !1, a.updateViewOnZoom(l, t.scale, t.originX, t.originY), n.dispatchAction(i.extend(u(), {
                zoom: t.scale,
                originX: t.originX,
                originY: t.originY
            })), this._updateGroup) {
                var e = this.group.scale;
                this._regionsGroup.traverse(function(t) {
                    "text" === t.type && t.attr("scale", [
                        1 / e[0],
                        1 / e[1]
                    ]);
                });
            }
        }, this);
        s.setPointerChecker(function(e, i, a) {
            return r.getViewRectAfterRoam().contain(i, a) && !o(e, n, t);
        });
    }
};
var f = d;
module.exports = f;
