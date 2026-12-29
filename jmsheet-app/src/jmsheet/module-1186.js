var i = require("./module-1187.js"), r = require("./module-110.js"), a = require("./module-61.js").getLayoutRect, o = require("./module-3.js").each;
function s(t, e, n) {
    this.dimension = "single";
    this.dimensions = [
        "single"
    ];
    this._axis = null;
    this._rect;
    this._init(t, e, n);
    this.model = t;
}
s.prototype = {
    type: "singleAxis",
    axisPointerEnabled: !0,
    constructor: s,
    _init: function(t, e, n) {
        var a = this.dimension, o = new i(a, r.createScaleByModel(t), [
            0,
            0
        ], t.get("type"), t.get("position")), s = "category" === o.type;
        o.onBand = s && t.get("boundaryGap");
        o.inverse = t.get("inverse");
        o.orient = t.get("orient");
        t.axis = o;
        o.model = t;
        o.coordinateSystem = this;
        this._axis = o;
    },
    update: function(t, e) {
        t.eachSeries(function(t) {
            if (t.coordinateSystem === this) {
                var e = t.getData();
                o(e.mapDimension(this.dimension, !0), function(t) {
                    this._axis.scale.unionExtentFromData(e, t);
                }, this);
                r.niceScaleExtent(this._axis.scale, this._axis.model);
            }
        }, this);
    },
    resize: function(t, e) {
        this._rect = a({
            left: t.get("left"),
            top: t.get("top"),
            right: t.get("right"),
            bottom: t.get("bottom"),
            width: t.get("width"),
            height: t.get("height")
        }, {
            width: e.getWidth(),
            height: e.getHeight()
        });
        this._adjustAxis();
    },
    getRect: function() {
        return this._rect;
    },
    _adjustAxis: function() {
        var t = this._rect, e = this._axis, n = e.isHorizontal(), i = n ? [
            0,
            t.width
        ] : [
            0,
            t.height
        ], r = e.reverse ? 1 : 0;
        e.setExtent(i[r], i[1 - r]);
        this._updateAxisTransform(e, n ? t.x : t.y);
    },
    _updateAxisTransform: function(t, e) {
        var n = t.getExtent(), i = n[0] + n[1], r = t.isHorizontal();
        t.toGlobalCoord = r ? function(t) {
            return t + e;
        } : function(t) {
            return i - t + e;
        };
        t.toLocalCoord = r ? function(t) {
            return t - e;
        } : function(t) {
            return i - t + e;
        };
    },
    getAxis: function() {
        return this._axis;
    },
    getBaseAxis: function() {
        return this._axis;
    },
    getAxes: function() {
        return [
            this._axis
        ];
    },
    getTooltipAxes: function() {
        return {
            baseAxes: [
                this.getAxis()
            ]
        };
    },
    containPoint: function(t) {
        var e = this.getRect(), n = this.getAxis();
        return "horizontal" === n.orient ? n.contain(n.toLocalCoord(t[0])) && t[1] >= e.y && t[1] <= e.y + e.height : n.contain(n.toLocalCoord(t[1])) && t[0] >= e.y && t[0] <= e.y + e.height;
    },
    pointToData: function(t) {
        var e = this.getAxis();
        return [
            e.coordToData(e.toLocalCoord(t["horizontal" === e.orient ? 0 : 1]))
        ];
    },
    dataToPoint: function(t) {
        var e = this.getAxis(), n = this.getRect(), i = [], r = "horizontal" === e.orient ? 0 : 1;
        return t instanceof Array && (t = t[0]), i[r] = e.toGlobalCoord(e.dataToCoord(+t)), i[1 - r] = 0 === r ? n.y + n.height / 2 : n.x + n.width / 2, i;
    }
};
var l = s;
module.exports = l;
