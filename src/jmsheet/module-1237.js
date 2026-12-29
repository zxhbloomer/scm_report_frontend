var i = require("./module-23.js"), r = require("./module-3.js"), a = require("./module-371.js"), o = require("./module-541.js"), s = require("./module-542.js"), l = require("./module-203.js"), c = require("./module-150.js"), u = require("./module-153.js");
require("./module-1238.js");
var A = c.toolbox.dataZoom, h = r.each;
function d(t, e, n) {
    (this._brushController = new a(n.getZr())).on("brush", r.bind(this._onBrush, this)).mount();
    this._isZoomActive;
}
d.defaultOption = {
    show: !0,
    filterMode: "filter",
    icon: {
        zoom: "M0,13.5h26.9 M13.5,26.9V0 M32.1,13.5H58V58H13.5 V32.1",
        back: "M22,1.4L9.9,13.5l12.3,12.3 M10.3,13.5H54.9v44.6 H10.3v-26"
    },
    title: r.clone(A.title),
    brushStyle: {
        borderWidth: 0,
        color: "rgba(0,0,0,0.2)"
    }
};
var f = d.prototype;
f.render = function(t, e, n, i) {
    this.model = t;
    this.ecModel = e;
    this.api = n;
    (function(t, e, n, i, r) {
        var a = n._isZoomActive;
        i && "takeGlobalCursor" === i.type && (a = "dataZoomSelect" === i.key && i.dataZoomSelectActive);
        n._isZoomActive = a;
        t.setIconStatus("zoom", a ? "emphasis" : "normal");
        var s = new o(g(t.option), e, {
            include: [
                "grid"
            ]
        });
        n._brushController.setPanels(s.makePanelOpts(r, function(t) {
            return t.xAxisDeclared && !t.yAxisDeclared ? "lineX" : !t.xAxisDeclared && t.yAxisDeclared ? "lineY" : "rect";
        })).enableBrush(!!a && {
            brushType: "auto",
            brushStyle: t.getModel("brushStyle").getItemStyle()
        });
    })(t, e, this, i, n);
    (function(t, e) {
        t.setIconStatus("back", s.count(e) > 1 ? "emphasis" : "normal");
    })(t, e);
};
f.onclick = function(t, e, n) {
    p[n].call(this);
};
f.remove = function(t, e) {
    this._brushController.unmount();
};
f.dispose = function(t, e) {
    this._brushController.dispose();
};
var p = {
    zoom: function() {
        var t = !this._isZoomActive;
        this.api.dispatchAction({
            type: "takeGlobalCursor",
            key: "dataZoomSelect",
            dataZoomSelectActive: t
        });
    },
    back: function() {
        this._dispatchZoomAction(s.pop(this.ecModel));
    }
};
function g(t) {
    var e = {};
    return r.each([
        "xAxisIndex",
        "yAxisIndex"
    ], function(n) {
        e[n] = t[n];
        null == e[n] && (e[n] = "all");
        (!1 === e[n] || "none" === e[n]) && (e[n] = []);
    }), e;
}
f._onBrush = function(t, e) {
    if (e.isEnd && t.length) {
        var n = {}, i = this.ecModel;
        this._brushController.updateCovers([]);
        new o(g(this.model.option), i, {
            include: [
                "grid"
            ]
        }).matchOutputRanges(t, i, function(t, e, n) {
            if ("cartesian2d" === n.type) {
                var i = t.brushType;
                "rect" === i ? (r("x", n, e[0]), r("y", n, e[1])) : r({
                    lineX: "x",
                    lineY: "y"
                }[i], n, e);
            }
        });
        s.push(i, n);
        this._dispatchZoomAction(n);
    }
    function r(t, e, r) {
        var a = e.getAxis(t), o = a.model, s = function(t, e, n) {
            var i;
            return n.eachComponent({
                mainType: "dataZoom",
                subType: "select"
            }, function(n) {
                n.getAxisModel(t, e.componentIndex) && (i = n);
            }), i;
        }(t, o, i), c = s.findRepresentativeAxisProxy(o).getMinMaxSpan();
        null == c.minValueSpan && null == c.maxValueSpan || (r = l(0, r.slice(), a.scale.getExtent(), 0, c.minValueSpan, c.maxValueSpan));
        s && (n[s.id] = {
            dataZoomId: s.id,
            startValue: r[0],
            endValue: r[1]
        });
    }
};
f._dispatchZoomAction = function(t) {
    var e = [];
    h(t, function(t, n) {
        e.push(r.clone(t));
    });
    e.length && this.api.dispatchAction({
        type: "dataZoom",
        from: this.uid,
        batch: e
    });
};
u.register("dataZoom", d);
i.registerPreprocessor(function(t) {
    if (t) {
        var e = t.dataZoom || (t.dataZoom = []);
        r.isArray(e) || (t.dataZoom = e = [
            e
        ]);
        var n = t.toolbox;
        if (n && (r.isArray(n) && (n = n[0]), n && n.feature)) {
            var i = n.feature.dataZoom;
            a("xAxis", i);
            a("yAxis", i);
        }
    }
    function a(n, i) {
        if (i) {
            var a = n + "Index", o = i[a];
            null == o || "all" === o || r.isArray(o) || (o = !1 === o || "none" === o ? [] : [
                o
            ]);
            (function(e, n) {
                var i = t[e];
                r.isArray(i) || (i = i ? [
                    i
                ] : []);
                h(i, n);
            })(n, function(t, s) {
                if (null == o || "all" === o || -1 !== r.indexOf(o, s)) {
                    var l = {
                        type: "select",
                        $fromToolbox: !0,
                        filterMode: i.filterMode || "filter",
                        id: "\0_ec_\0toolbox-dataZoom_" + n + s
                    };
                    l[a] = s;
                    e.push(l);
                }
            });
        }
    }
});
var v = d;
module.exports = v;
