var i = require("./module-80.js"), r = require("./module-200.js"), a = require("./module-238.js").getDimensionTypeByAxis, o = require("./module-104.js"), s = require("./module-3.js"), l = require("./module-47.js").groupData, c = require("./module-62.js").encodeHTML, u = require("./module-243.js"), A = i.extend({
    type: "series.themeRiver",
    dependencies: [
        "singleAxis"
    ],
    nameMap: null,
    init: function(t) {
        A.superApply(this, "init", arguments);
        this.legendVisualProvider = new u(s.bind(this.getData, this), s.bind(this.getRawData, this));
    },
    fixData: function(t) {
        var e = t.length, n = {}, i = l(t, function(t) {
            return n.hasOwnProperty(t[0]) || (n[t[0]] = -1), t[2];
        }), r = [];
        i.buckets.each(function(t, e) {
            r.push({
                name: e,
                dataList: t
            });
        });
        for(var a = r.length, o = 0; o < a; ++o){
            for(var s = r[o].name, c = 0; c < r[o].dataList.length; ++c){
                var u = r[o].dataList[c][0];
                n[u] = o;
            }
            for(var u in n)n.hasOwnProperty(u) && n[u] !== o && (n[u] = o, t[e] = [], t[e][0] = u, t[e][1] = 0, t[e][2] = s, e++);
        }
        return t;
    },
    getInitialData: function(t, e) {
        for(var n = e.queryComponents({
            mainType: "singleAxis",
            index: this.get("singleAxisIndex"),
            id: this.get("singleAxisId")
        })[0].get("type"), i = s.filter(t.data, function(t) {
            return void 0 !== t[2];
        }), l = this.fixData(i || []), c = [], u = this.nameMap = s.createHashMap(), A = 0, h = 0; h < l.length; ++h)c.push(l[h][2]), u.get(l[h][2]) || (u.set(l[h][2], A), A++);
        var d = r(l, {
            coordDimensions: [
                "single"
            ],
            dimensionsDefine: [
                {
                    name: "time",
                    type: a(n)
                },
                {
                    name: "value",
                    type: "float"
                },
                {
                    name: "name",
                    type: "ordinal"
                }
            ],
            encodeDefine: {
                single: 0,
                value: 1,
                itemName: 2
            }
        }), f = new o(d, this);
        return f.initData(l), f;
    },
    getLayerSeries: function() {
        for(var t = this.getData(), e = t.count(), n = [], i = 0; i < e; ++i)n[i] = i;
        var r = t.mapDimension("single"), a = l(n, function(e) {
            return t.get("name", e);
        }), o = [];
        return a.buckets.each(function(e, n) {
            e.sort(function(e, n) {
                return t.get(r, e) - t.get(r, n);
            });
            o.push({
                name: n,
                indices: e
            });
        }), o;
    },
    getAxisTooltipData: function(t, e, n) {
        s.isArray(t) || (t = t ? [
            t
        ] : []);
        for(var i, r = this.getData(), a = this.getLayerSeries(), o = [], l = a.length, c = 0; c < l; ++c){
            for(var u = Number.MAX_VALUE, A = -1, h = a[c].indices.length, d = 0; d < h; ++d){
                var f = r.get(t[0], a[c].indices[d]), p = Math.abs(f - e);
                p <= u && (i = f, u = p, A = a[c].indices[d]);
            }
            o.push(A);
        }
        return {
            dataIndices: o,
            nestestValue: i
        };
    },
    formatTooltip: function(t) {
        var e = this.getData(), n = e.getName(t), i = e.get(e.mapDimension("value"), t);
        return (isNaN(i) || null == i) && (i = "-"), c(n + " : " + i);
    },
    defaultOption: {
        zlevel: 0,
        z: 2,
        coordinateSystem: "singleAxis",
        boundaryGap: [
            "10%",
            "10%"
        ],
        singleAxisIndex: 0,
        animationEasing: "linear",
        label: {
            margin: 4,
            show: !0,
            position: "left",
            color: "#000",
            fontSize: 11
        },
        emphasis: {
            label: {
                show: !0
            }
        }
    }
}), h = A;
module.exports = h;
