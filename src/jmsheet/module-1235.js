var i = require("./module-23.js"), r = require("./module-3.js"), a = require("./module-150.js"), o = require("./module-153.js"), s = a.toolbox.magicType, l = "__ec_magicType_stack__";
function c(t) {
    this.model = t;
}
c.defaultOption = {
    show: !0,
    type: [],
    icon: {
        line: "M4.1,28.9h7.1l9.3-22l7.4,38l9.7-19.7l3,12.8h14.9M4.1,58h51.4",
        bar: "M6.7,22.9h10V48h-10V22.9zM24.9,13h10v35h-10V13zM43.2,2h10v46h-10V2zM3.1,58h53.7",
        stack: "M8.2,38.4l-8.4,4.1l30.6,15.3L60,42.5l-8.1-4.1l-21.5,11L8.2,38.4z M51.9,30l-8.1,4.2l-13.4,6.9l-13.9-6.9L8.2,30l-8.4,4.2l8.4,4.2l22.2,11l21.5-11l8.1-4.2L51.9,30z M51.9,21.7l-8.1,4.2L35.7,30l-5.3,2.8L24.9,30l-8.4-4.1l-8.3-4.2l-8.4,4.2L8.2,30l8.3,4.2l13.9,6.9l13.4-6.9l8.1-4.2l8.1-4.1L51.9,21.7zM30.4,2.2L-0.2,17.5l8.4,4.1l8.3,4.2l8.4,4.2l5.5,2.7l5.3-2.7l8.1-4.2l8.1-4.2l8.1-4.1L30.4,2.2z"
    },
    title: r.clone(s.title),
    option: {},
    seriesIndex: {}
};
var u = c.prototype;
u.getIcons = function() {
    var t = this.model, e = t.get("icon"), n = {};
    return r.each(t.get("type"), function(t) {
        e[t] && (n[t] = e[t]);
    }), n;
};
var A = {
    line: function(t, e, n, i) {
        if ("bar" === t) return r.merge({
            id: e,
            type: "line",
            data: n.get("data"),
            stack: n.get("stack"),
            markPoint: n.get("markPoint"),
            markLine: n.get("markLine")
        }, i.get("option.line") || {}, !0);
    },
    bar: function(t, e, n, i) {
        if ("line" === t) return r.merge({
            id: e,
            type: "bar",
            data: n.get("data"),
            stack: n.get("stack"),
            markPoint: n.get("markPoint"),
            markLine: n.get("markLine")
        }, i.get("option.bar") || {}, !0);
    },
    stack: function(t, e, n, i) {
        var a = n.get("stack") === l;
        if ("line" === t || "bar" === t) return i.setIconStatus("stack", a ? "normal" : "emphasis"), r.merge({
            id: e,
            stack: a ? "" : l
        }, i.get("option.stack") || {}, !0);
    }
}, h = [
    [
        "line",
        "bar"
    ],
    [
        "stack"
    ]
];
u.onclick = function(t, e, n) {
    var i = this.model, a = i.get("seriesIndex." + n);
    if (A[n]) {
        var o, c = {
            series: []
        };
        if (r.each(h, function(t) {
            r.indexOf(t, n) >= 0 && r.each(t, function(t) {
                i.setIconStatus(t, "normal");
            });
        }), i.setIconStatus(n, "emphasis"), t.eachComponent({
            mainType: "series",
            query: null == a ? null : {
                seriesIndex: a
            }
        }, function(e) {
            var a = e.subType, o = e.id, s = A[n](a, o, e, i);
            s && (r.defaults(s, e.option), c.series.push(s));
            var l = e.coordinateSystem;
            if (l && "cartesian2d" === l.type && ("line" === n || "bar" === n)) {
                var u = l.getAxesByScale("ordinal")[0];
                if (u) {
                    var h = u.dim + "Axis", d = t.queryComponents({
                        mainType: h,
                        index: e.get(name + "Index"),
                        id: e.get(name + "Id")
                    })[0].componentIndex;
                    c[h] = c[h] || [];
                    for(var f = 0; f <= d; f++)c[h][d] = c[h][d] || {};
                    c[h][d].boundaryGap = "bar" === n;
                }
            }
        }), "stack" === n) o = c.series && c.series[0] && c.series[0].stack === l ? r.merge({
            stack: s.title.tiled
        }, s.title) : r.clone(s.title);
        e.dispatchAction({
            type: "changeMagicType",
            currentType: n,
            newOption: c,
            newTitle: o,
            featureName: "magicType"
        });
    }
};
i.registerAction({
    type: "changeMagicType",
    event: "magicTypeChanged",
    update: "prepareAndUpdate"
}, function(t, e) {
    e.mergeOption(t.newOption);
});
o.register("magicType", c);
var d = c;
module.exports = d;
