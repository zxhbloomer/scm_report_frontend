require("./module-51.js").__DEV__;
var i = require("./module-23.js"), r = require("./module-3.js"), a = require("./module-47.js"), o = require("./module-32.js"), s = require("./module-61.js"), l = require("./module-38.js").parsePercent, c = {
    path: null,
    compoundPath: null,
    group: o.Group,
    image: o.Image,
    text: o.Text
};
i.registerPreprocessor(function(t) {
    var e = t.graphic;
    r.isArray(e) ? e[0] && e[0].elements ? t.graphic = [
        t.graphic[0]
    ] : t.graphic = [
        {
            elements: e
        }
    ] : e && !e.elements && (t.graphic = [
        {
            elements: [
                e
            ]
        }
    ]);
});
var u = i.extendComponentModel({
    type: "graphic",
    defaultOption: {
        elements: [],
        parentId: null
    },
    _elOptionsToUpdate: null,
    mergeOption: function(t) {
        var e = this.option.elements;
        this.option.elements = null;
        u.superApply(this, "mergeOption", arguments);
        this.option.elements = e;
    },
    optionUpdated: function(t, e) {
        var n = this.option, i = (e ? n : t).elements, o = n.elements = e ? [] : n.elements, l = [];
        this._flatten(i, l);
        var c = a.mappingToExists(o, l);
        a.makeIdAndName(c);
        var u = this._elOptionsToUpdate = [];
        r.each(c, function(t, e) {
            var n = t.option;
            n && (u.push(n), function(t, e) {
                var n = t.exist;
                if (e.id = t.keyInfo.id, !e.type && n && (e.type = n.type), null == e.parentId) {
                    var i = e.parentOption;
                    i ? e.parentId = i.id : n && (e.parentId = n.parentId);
                }
                e.parentOption = null;
            }(t, n), function(t, e, n) {
                var i = r.extend({}, n), a = t[e], o = n.$action || "merge";
                "merge" === o ? a ? (r.merge(a, i, !0), s.mergeLayoutParam(a, i, {
                    ignoreSize: !0
                }), s.copyLayoutParams(n, a)) : t[e] = i : "replace" === o ? t[e] = i : "remove" === o && a && (t[e] = null);
            }(o, e, n), function(t, e) {
                if (!t) return;
                t.hv = e.hv = [
                    d(e, [
                        "left",
                        "right"
                    ]),
                    d(e, [
                        "top",
                        "bottom"
                    ])
                ];
                "group" === t.type && (null == t.width && (t.width = e.width = 0), null == t.height && (t.height = e.height = 0));
            }(o[e], n));
        }, this);
        for(var A = o.length - 1; A >= 0; A--)null == o[A] ? o.splice(A, 1) : delete o[A].$action;
    },
    _flatten: function(t, e, n) {
        r.each(t, function(t) {
            if (t) {
                n && (t.parentOption = n);
                e.push(t);
                var i = t.children;
                "group" === t.type && i && this._flatten(i, e, t);
                delete t.children;
            }
        }, this);
    },
    useElOptionsToUpdate: function() {
        var t = this._elOptionsToUpdate;
        return this._elOptionsToUpdate = null, t;
    }
});
function A(t, e, n, i) {
    var r = n.type, a = new (c.hasOwnProperty(r) ? c[r] : o.getShapeClass(r))(n);
    e.add(a);
    i.set(t, a);
    a.__ecGraphicId = t;
}
function h(t, e) {
    var n = t && t.parent;
    n && ("group" === t.type && t.traverse(function(t) {
        h(t, e);
    }), e.removeKey(t.__ecGraphicId), n.remove(t));
}
function d(t, e) {
    var n;
    return r.each(e, function(e) {
        null != t[e] && "auto" !== t[e] && (n = !0);
    }), n;
}
i.extendComponentView({
    type: "graphic",
    init: function(t, e) {
        this._elMap = r.createHashMap();
        this._lastGraphicModel;
    },
    render: function(t, e, n) {
        t !== this._lastGraphicModel && this._clear();
        this._lastGraphicModel = t;
        this._updateElements(t);
        this._relocate(t, n);
    },
    _updateElements: function(t) {
        var e = t.useElOptionsToUpdate();
        if (e) {
            var n = this._elMap, i = this.group;
            r.each(e, function(e) {
                var a = e.$action, o = e.id, l = n.get(o), c = e.parentId, u = null != c ? n.get(c) : i, d = e.style;
                "text" === e.type && d && (e.hv && e.hv[1] && (d.textVerticalAlign = d.textBaseline = null), !d.hasOwnProperty("textFill") && d.fill && (d.textFill = d.fill), !d.hasOwnProperty("textStroke") && d.stroke && (d.textStroke = d.stroke));
                var f = function(t) {
                    return t = r.extend({}, t), r.each([
                        "id",
                        "parentId",
                        "$action",
                        "hv",
                        "bounding"
                    ].concat(s.LOCATION_PARAMS), function(e) {
                        delete t[e];
                    }), t;
                }(e);
                a && "merge" !== a ? "replace" === a ? (h(l, n), A(o, u, f, n)) : "remove" === a && h(l, n) : l ? l.attr(f) : A(o, u, f, n);
                var p = n.get(o);
                p && (p.__ecGraphicWidthOption = e.width, p.__ecGraphicHeightOption = e.height, function(t, e) {
                    var n = t.eventData;
                    t.silent || t.ignore || n || (n = t.eventData = {
                        componentType: "graphic",
                        componentIndex: e.componentIndex,
                        name: t.name
                    });
                    n && (n.info = t.info);
                }(p, t));
            });
        }
    },
    _relocate: function(t, e) {
        for(var n = t.option.elements, i = this.group, r = this._elMap, a = e.getWidth(), o = e.getHeight(), c = 0; c < n.length; c++){
            var u = n[c];
            if ((h = r.get(u.id)) && h.isGroup) {
                var A = (d = h.parent) === i;
                h.__ecGraphicWidth = l(h.__ecGraphicWidthOption, A ? a : d.__ecGraphicWidth) || 0;
                h.__ecGraphicHeight = l(h.__ecGraphicHeightOption, A ? o : d.__ecGraphicHeight) || 0;
            }
        }
        for(c = n.length - 1; c >= 0; c--){
            var h;
            u = n[c];
            if (h = r.get(u.id)) {
                var d, f = (d = h.parent) === i ? {
                    width: a,
                    height: o
                } : {
                    width: d.__ecGraphicWidth,
                    height: d.__ecGraphicHeight
                };
                s.positionElement(h, u, f, null, {
                    hv: u.hv,
                    boundingMode: u.bounding
                });
            }
        }
    },
    _clear: function() {
        var t = this._elMap;
        t.each(function(e) {
            h(e, t);
        });
        this._elMap = r.createHashMap();
    },
    dispose: function() {
        this._clear();
    }
});
