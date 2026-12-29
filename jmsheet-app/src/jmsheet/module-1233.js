var i = require("./module-23.js"), r = require("./module-3.js"), a = require("./module-99.js"), o = require("./module-153.js"), s = require("./module-32.js"), l = require("./module-75.js"), c = require("./module-175.js"), u = require("./module-540.js"), A = i.extendComponentView({
    type: "toolbox",
    render: function(t, e, n, i) {
        var A = this.group;
        if (A.removeAll(), t.get("show")) {
            var h = +t.get("itemSize"), d = t.get("feature") || {}, f = this._features || (this._features = {}), p = [];
            r.each(d, function(t, e) {
                p.push(e);
            });
            new c(this._featureNames || [], p).add(g).update(g).remove(r.curry(g, null)).execute();
            this._featureNames = p;
            u.layout(A, t, n);
            A.add(u.makeBackground(A.getBoundingRect(), t));
            A.eachChild(function(t) {
                var e = t.__title, i = t.hoverStyle;
                if (i && e) {
                    var r = a.getBoundingRect(e, a.makeFont(i)), o = t.position[0] + A.position[0], s = !1;
                    t.position[1] + A.position[1] + h + r.height > n.getHeight() && (i.textPosition = "top", s = !0);
                    var l = s ? -5 - r.height : h + 8;
                    o + r.width / 2 > n.getWidth() ? (i.textPosition = [
                        "100%",
                        l
                    ], i.textAlign = "right") : o - r.width / 2 < 0 && (i.textPosition = [
                        0,
                        l
                    ], i.textAlign = "left");
                }
            });
        }
        function g(a, c) {
            var u, g = p[a], v = p[c], m = d[g], y = new l(m, t, t.ecModel);
            if (i && null != i.newTitle && i.featureName === g && (m.title = i.newTitle), g && !v) {
                if (function(t) {
                    return 0 === t.indexOf("my");
                }(g)) u = {
                    model: y,
                    onclick: y.option.onclick,
                    featureName: g
                };
                else {
                    var w = o.get(g);
                    if (!w) return;
                    u = new w(y, e, n);
                }
                f[g] = u;
            } else {
                if (!(u = f[v])) return;
                u.model = y;
                u.ecModel = e;
                u.api = n;
            }
            g || !v ? y.get("show") && !u.unusable ? (!function(i, a, o) {
                var l = i.getModel("iconStyle"), c = i.getModel("emphasis.iconStyle"), u = a.getIcons ? a.getIcons() : i.get("icon"), d = i.get("title") || {};
                if ("string" == typeof u) {
                    var f = u, p = d;
                    d = {};
                    (u = {})[o] = f;
                    d[o] = p;
                }
                var g = i.iconPaths = {};
                r.each(u, function(o, u) {
                    var f = s.createIcon(o, {}, {
                        x: -h / 2,
                        y: -h / 2,
                        width: h,
                        height: h
                    });
                    f.setStyle(l.getItemStyle());
                    f.hoverStyle = c.getItemStyle();
                    f.setStyle({
                        text: d[u],
                        textAlign: c.get("textAlign"),
                        textBorderRadius: c.get("textBorderRadius"),
                        textPadding: c.get("textPadding"),
                        textFill: null
                    });
                    var p = t.getModel("tooltip");
                    p && p.get("show") && f.attr("tooltip", r.extend({
                        content: d[u],
                        formatter: p.get("formatter", !0) || function() {
                            return d[u];
                        },
                        formatterParams: {
                            componentType: "toolbox",
                            name: u,
                            title: d[u],
                            $vars: [
                                "name",
                                "title"
                            ]
                        },
                        position: p.get("position", !0) || "bottom"
                    }, p.option));
                    s.setHoverStyle(f);
                    t.get("showTitle") && (f.__title = d[u], f.on("mouseover", function() {
                        var e = c.getItemStyle(), n = "vertical" === t.get("orient") ? null == t.get("right") ? "right" : "left" : null == t.get("bottom") ? "bottom" : "top";
                        f.setStyle({
                            textFill: c.get("textFill") || e.fill || e.stroke || "#000",
                            textBackgroundColor: c.get("textBackgroundColor"),
                            textPosition: c.get("textPosition") || n
                        });
                    }).on("mouseout", function() {
                        f.setStyle({
                            textFill: null,
                            textBackgroundColor: null
                        });
                    }));
                    f.trigger(i.get("iconStatus." + u) || "normal");
                    A.add(f);
                    f.on("click", r.bind(a.onclick, a, e, n, u));
                    g[u] = f;
                });
            }(y, u, g), y.setIconStatus = function(t, e) {
                var n = this.option, i = this.iconPaths;
                n.iconStatus = n.iconStatus || {};
                n.iconStatus[t] = e;
                i[t] && i[t].trigger(e);
            }, u.render && u.render(y, e, n, i)) : u.remove && u.remove(e, n) : u.dispose && u.dispose(e, n);
        }
    },
    updateView: function(t, e, n, i) {
        r.each(this._features, function(t) {
            t.updateView && t.updateView(t.model, e, n, i);
        });
    },
    remove: function(t, e) {
        r.each(this._features, function(n) {
            n.remove && n.remove(t, e);
        });
        this.group.removeAll();
    },
    dispose: function(t, e) {
        r.each(this._features, function(n) {
            n.dispose && n.dispose(t, e);
        });
    }
});
module.exports = A;
