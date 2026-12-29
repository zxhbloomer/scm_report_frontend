var i = require("./module-3.js"), r = require("./module-553.js"), a = require("./module-38.js"), o = [
    20,
    140
], s = r.extend({
    type: "visualMap.continuous",
    defaultOption: {
        align: "auto",
        calculable: !1,
        range: null,
        realtime: !0,
        itemHeight: null,
        itemWidth: null,
        hoverLink: !0,
        hoverLinkDataSize: null,
        hoverLinkOnHandle: null
    },
    optionUpdated: function(t, e) {
        s.superApply(this, "optionUpdated", arguments);
        this.resetExtent();
        this.resetVisual(function(t) {
            t.mappingMethod = "linear";
            t.dataExtent = this.getExtent();
        });
        this._resetRange();
    },
    resetItemSize: function() {
        s.superApply(this, "resetItemSize", arguments);
        var t = this.itemSize;
        "horizontal" === this._orient && t.reverse();
        (null == t[0] || isNaN(t[0])) && (t[0] = o[0]);
        (null == t[1] || isNaN(t[1])) && (t[1] = o[1]);
    },
    _resetRange: function() {
        var t = this.getExtent(), e = this.option.range;
        !e || e.auto ? (t.auto = 1, this.option.range = t) : i.isArray(e) && (e[0] > e[1] && e.reverse(), e[0] = Math.max(e[0], t[0]), e[1] = Math.min(e[1], t[1]));
    },
    completeVisualOption: function() {
        r.prototype.completeVisualOption.apply(this, arguments);
        i.each(this.stateList, function(t) {
            var e = this.option.controller[t].symbolSize;
            e && e[0] !== e[1] && (e[0] = 0);
        }, this);
    },
    setSelected: function(t) {
        this.option.range = t.slice();
        this._resetRange();
    },
    getSelected: function() {
        var t = this.getExtent(), e = a.asc((this.get("range") || []).slice());
        return e[0] > t[1] && (e[0] = t[1]), e[1] > t[1] && (e[1] = t[1]), e[0] < t[0] && (e[0] = t[0]), e[1] < t[0] && (e[1] = t[0]), e;
    },
    getValueState: function(t) {
        var e = this.option.range, n = this.getExtent();
        return (e[0] <= n[0] || e[0] <= t) && (e[1] >= n[1] || t <= e[1]) ? "inRange" : "outOfRange";
    },
    findTargetDataIndices: function(t) {
        var e = [];
        return this.eachTargetSeries(function(n) {
            var i = [], r = n.getData();
            r.each(this.getDataDimension(r), function(e, n) {
                t[0] <= e && e <= t[1] && i.push(n);
            }, this);
            e.push({
                seriesId: n.id,
                dataIndex: i
            });
        }, this), e;
    },
    getVisualMeta: function(t) {
        var e = l(this, "outOfRange", this.getExtent()), n = l(this, "inRange", this.option.range.slice()), i = [];
        function r(e, n) {
            i.push({
                value: e,
                color: t(e, n)
            });
        }
        for(var a = 0, o = 0, s = n.length, c = e.length; o < c && (!n.length || e[o] <= n[0]); o++)e[o] < n[a] && r(e[o], "outOfRange");
        for(var u = 1; a < s; a++, u = 0)u && i.length && r(n[a], "outOfRange"), r(n[a], "inRange");
        for(u = 1; o < c; o++)(!n.length || n[n.length - 1] < e[o]) && (u && (i.length && r(i[i.length - 1].value, "outOfRange"), u = 0), r(e[o], "outOfRange"));
        var A = i.length;
        return {
            stops: i,
            outerColors: [
                A ? i[0].color : "transparent",
                A ? i[A - 1].color : "transparent"
            ]
        };
    }
});
function l(t, e, n) {
    if (n[0] === n[1]) return n.slice();
    for(var i = (n[1] - n[0]) / 200, r = n[0], a = [], o = 0; o <= 200 && r < n[1]; o++)a.push(r), r += i;
    return a.push(n[1]), a;
}
var c = s;
module.exports = c;
