var i = require("./module-1214.js"), r = require("./module-1215.js"), a = function(t) {
    this.name = t || "";
    this.cx = 0;
    this.cy = 0;
    this._radiusAxis = new i;
    this._angleAxis = new r;
    this._radiusAxis.polar = this._angleAxis.polar = this;
};
a.prototype = {
    type: "polar",
    axisPointerEnabled: !0,
    constructor: a,
    dimensions: [
        "radius",
        "angle"
    ],
    model: null,
    containPoint: function(t) {
        var e = this.pointToCoord(t);
        return this._radiusAxis.contain(e[0]) && this._angleAxis.contain(e[1]);
    },
    containData: function(t) {
        return this._radiusAxis.containData(t[0]) && this._angleAxis.containData(t[1]);
    },
    getAxis: function(t) {
        return this["_" + t + "Axis"];
    },
    getAxes: function() {
        return [
            this._radiusAxis,
            this._angleAxis
        ];
    },
    getAxesByScale: function(t) {
        var e = [], n = this._angleAxis, i = this._radiusAxis;
        return n.scale.type === t && e.push(n), i.scale.type === t && e.push(i), e;
    },
    getAngleAxis: function() {
        return this._angleAxis;
    },
    getRadiusAxis: function() {
        return this._radiusAxis;
    },
    getOtherAxis: function(t) {
        var e = this._angleAxis;
        return t === e ? this._radiusAxis : e;
    },
    getBaseAxis: function() {
        return this.getAxesByScale("ordinal")[0] || this.getAxesByScale("time")[0] || this.getAngleAxis();
    },
    getTooltipAxes: function(t) {
        var e = null != t && "auto" !== t ? this.getAxis(t) : this.getBaseAxis();
        return {
            baseAxes: [
                e
            ],
            otherAxes: [
                this.getOtherAxis(e)
            ]
        };
    },
    dataToPoint: function(t, e) {
        return this.coordToPoint([
            this._radiusAxis.dataToRadius(t[0], e),
            this._angleAxis.dataToAngle(t[1], e)
        ]);
    },
    pointToData: function(t, e) {
        var n = this.pointToCoord(t);
        return [
            this._radiusAxis.radiusToData(n[0], e),
            this._angleAxis.angleToData(n[1], e)
        ];
    },
    pointToCoord: function(t) {
        var e = t[0] - this.cx, n = t[1] - this.cy, i = this.getAngleAxis(), r = i.getExtent(), a = Math.min(r[0], r[1]), o = Math.max(r[0], r[1]);
        i.inverse ? a = o - 360 : o = a + 360;
        var s = Math.sqrt(e * e + n * n);
        e /= s;
        n /= s;
        for(var l = Math.atan2(-n, e) / Math.PI * 180, c = l < a ? 1 : -1; l < a || l > o;)l += 360 * c;
        return [
            s,
            l
        ];
    },
    coordToPoint: function(t) {
        var e = t[0], n = t[1] / 180 * Math.PI;
        return [
            Math.cos(n) * e + this.cx,
            -Math.sin(n) * e + this.cy
        ];
    },
    getArea: function() {
        var t = this.getAngleAxis(), e = this.getRadiusAxis().getExtent().slice();
        e[0] > e[1] && e.reverse();
        var n = t.getExtent(), i = Math.PI / 180;
        return {
            cx: this.cx,
            cy: this.cy,
            r0: e[0],
            r: e[1],
            startAngle: -n[0] * i,
            endAngle: -n[1] * i,
            clockwise: t.inverse,
            contain: function(t, e) {
                var n = t - this.cx, i = e - this.cy, r = n * n + i * i, a = this.r, o = this.r0;
                return r <= a * a && r >= o * o;
            }
        };
    }
};
var o = a;
module.exports = o;
