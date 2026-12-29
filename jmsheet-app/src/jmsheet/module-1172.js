require("./module-51.js").__DEV__;
var i = require("./module-80.js"), r = require("./module-104.js"), a = require("./module-3.js"), o = a.concatArray, s = a.mergeAll, l = a.map, c = require("./module-62.js").encodeHTML, u = (require("./module-109.js"), "undefined" == typeof Uint32Array ? Array : Uint32Array), A = "undefined" == typeof Float64Array ? Array : Float64Array;
function h(t) {
    var e = t.data;
    e && e[0] && e[0][0] && e[0][0].coord && (t.data = l(e, function(t) {
        var e = {
            coords: [
                t[0].coord,
                t[1].coord
            ]
        };
        return t[0].name && (e.fromName = t[0].name), t[1].name && (e.toName = t[1].name), s([
            e,
            t[0],
            t[1]
        ]);
    }));
}
var d = i.extend({
    type: "series.lines",
    dependencies: [
        "grid",
        "polar"
    ],
    visualColorAccessPath: "lineStyle.color",
    init: function(t) {
        t.data = t.data || [];
        h(t);
        var e = this._processFlatCoordsArray(t.data);
        this._flatCoords = e.flatCoords;
        this._flatCoordsOffset = e.flatCoordsOffset;
        e.flatCoords && (t.data = new Float32Array(e.count));
        d.superApply(this, "init", arguments);
    },
    mergeOption: function(t) {
        if (h(t), t.data) {
            var e = this._processFlatCoordsArray(t.data);
            this._flatCoords = e.flatCoords;
            this._flatCoordsOffset = e.flatCoordsOffset;
            e.flatCoords && (t.data = new Float32Array(e.count));
        }
        d.superApply(this, "mergeOption", arguments);
    },
    appendData: function(t) {
        var e = this._processFlatCoordsArray(t.data);
        e.flatCoords && (this._flatCoords ? (this._flatCoords = o(this._flatCoords, e.flatCoords), this._flatCoordsOffset = o(this._flatCoordsOffset, e.flatCoordsOffset)) : (this._flatCoords = e.flatCoords, this._flatCoordsOffset = e.flatCoordsOffset), t.data = new Float32Array(e.count));
        this.getRawData().appendData(t.data);
    },
    _getCoordsFromItemModel: function(t) {
        var e = this.getData().getItemModel(t);
        return e.option instanceof Array ? e.option : e.getShallow("coords");
    },
    getLineCoordsCount: function(t) {
        return this._flatCoordsOffset ? this._flatCoordsOffset[2 * t + 1] : this._getCoordsFromItemModel(t).length;
    },
    getLineCoords: function(t, e) {
        if (this._flatCoordsOffset) {
            for(var n = this._flatCoordsOffset[2 * t], i = this._flatCoordsOffset[2 * t + 1], r = 0; r < i; r++)e[r] = e[r] || [], e[r][0] = this._flatCoords[n + 2 * r], e[r][1] = this._flatCoords[n + 2 * r + 1];
            return i;
        }
        var a = this._getCoordsFromItemModel(t);
        for(r = 0; r < a.length; r++)e[r] = e[r] || [], e[r][0] = a[r][0], e[r][1] = a[r][1];
        return a.length;
    },
    _processFlatCoordsArray: function(t) {
        var e = 0;
        if (this._flatCoords && (e = this._flatCoords.length), "number" == typeof t[0]) {
            for(var n = t.length, i = new u(n), r = new A(n), a = 0, o = 0, s = 0, l = 0; l < n;){
                s++;
                var c = t[l++];
                i[o++] = a + e;
                i[o++] = c;
                for(var h = 0; h < c; h++){
                    var d = t[l++], f = t[l++];
                    r[a++] = d;
                    r[a++] = f;
                }
            }
            return {
                flatCoordsOffset: new Uint32Array(i.buffer, 0, o),
                flatCoords: r,
                count: s
            };
        }
        return {
            flatCoordsOffset: null,
            flatCoords: null,
            count: t.length
        };
    },
    getInitialData: function(t, e) {
        var n = new r([
            "value"
        ], this);
        return n.hasItemOption = !1, n.initData(t.data, [], function(t, e, i, r) {
            if (t instanceof Array) return NaN;
            n.hasItemOption = !0;
            var a = t.value;
            return null != a ? a instanceof Array ? a[r] : a : void 0;
        }), n;
    },
    formatTooltip: function(t) {
        var e = this.getData().getItemModel(t), n = e.get("name");
        if (n) return n;
        var i = e.get("fromName"), r = e.get("toName"), a = [];
        return null != i && a.push(i), null != r && a.push(r), c(a.join(" > "));
    },
    preventIncremental: function() {
        return !!this.get("effect.show");
    },
    getProgressive: function() {
        var t = this.option.progressive;
        return null == t ? this.option.large ? 1e4 : this.get("progressive") : t;
    },
    getProgressiveThreshold: function() {
        var t = this.option.progressiveThreshold;
        return null == t ? this.option.large ? 2e4 : this.get("progressiveThreshold") : t;
    },
    defaultOption: {
        coordinateSystem: "geo",
        zlevel: 0,
        z: 2,
        legendHoverLink: !0,
        hoverAnimation: !0,
        xAxisIndex: 0,
        yAxisIndex: 0,
        symbol: [
            "none",
            "none"
        ],
        symbolSize: [
            10,
            10
        ],
        geoIndex: 0,
        effect: {
            show: !1,
            period: 4,
            constantSpeed: 0,
            symbol: "circle",
            symbolSize: 3,
            loop: !0,
            trailLength: .2
        },
        large: !1,
        largeThreshold: 2e3,
        polyline: !1,
        clip: !0,
        label: {
            show: !1,
            position: "end"
        },
        lineStyle: {
            opacity: .5
        }
    }
}), f = d;
module.exports = f;
