var i = require("./module-3.js"), r = require("./module-90.js"), a = require("./module-61.js"), o = require("./module-110.js"), s = require("./module-1141.js"), l = require("./module-32.js"), c = require("./module-38.js"), u = require("./module-203.js"), A = i.each, h = Math.min, d = Math.max, f = Math.floor, p = Math.ceil, g = c.round, v = Math.PI;
function m(t, e, n) {
    this._axesMap = i.createHashMap();
    this._axesLayout = {};
    this.dimensions = t.dimensions;
    this._rect;
    this._model = t;
    this._init(t, e, n);
}
function y(t, e) {
    return h(d(t, e[0]), e[1]);
}
function w(t, e) {
    var n = e.layoutLength / (e.axisCount - 1);
    return {
        position: n * t,
        axisNameAvailableWidth: n,
        axisLabelShow: !0
    };
}
function b(t, e) {
    var n, i, r = e.layoutLength, a = e.axisExpandWidth, o = e.axisCount, s = e.axisCollapseWidth, l = e.winInnerIndices, c = s, u = !1;
    return t < l[0] ? (n = t * s, i = s) : t <= l[1] ? (n = e.axisExpandWindow0Pos + t * a - e.axisExpandWindow[0], c = a, u = !0) : (n = r - (o - 1 - t) * s, i = s), {
        position: n,
        axisNameAvailableWidth: c,
        axisLabelShow: u,
        nameTruncateMaxWidth: i
    };
}
m.prototype = {
    type: "parallel",
    constructor: m,
    _init: function(t, e, n) {
        var i = t.dimensions, r = t.parallelAxisIndex;
        A(i, function(t, n) {
            var i = r[n], a = e.getComponent("parallelAxis", i), l = this._axesMap.set(t, new s(t, o.createScaleByModel(a), [
                0,
                0
            ], a.get("type"), i)), c = "category" === l.type;
            l.onBand = c && a.get("boundaryGap");
            l.inverse = a.get("inverse");
            a.axis = l;
            l.model = a;
            l.coordinateSystem = a.coordinateSystem = this;
        }, this);
    },
    update: function(t, e) {
        this._updateAxesFromSeries(this._model, t);
    },
    containPoint: function(t) {
        var e = this._makeLayoutInfo(), n = e.axisBase, i = e.layoutBase, r = e.pixelDimIndex, a = t[1 - r], o = t[r];
        return a >= n && a <= n + e.axisLength && o >= i && o <= i + e.layoutLength;
    },
    getModel: function() {
        return this._model;
    },
    _updateAxesFromSeries: function(t, e) {
        e.eachSeries(function(n) {
            if (t.contains(n, e)) {
                var i = n.getData();
                A(this.dimensions, function(t) {
                    var e = this._axesMap.get(t);
                    e.scale.unionExtentFromData(i, i.mapDimension(t));
                    o.niceScaleExtent(e.scale, e.model);
                }, this);
            }
        }, this);
    },
    resize: function(t, e) {
        this._rect = a.getLayoutRect(t.getBoxLayoutParams(), {
            width: e.getWidth(),
            height: e.getHeight()
        });
        this._layoutAxes();
    },
    getRect: function() {
        return this._rect;
    },
    _makeLayoutInfo: function() {
        var t, e = this._model, n = this._rect, i = [
            "x",
            "y"
        ], r = [
            "width",
            "height"
        ], a = e.get("layout"), o = "horizontal" === a ? 0 : 1, s = n[r[o]], l = [
            0,
            s
        ], c = this.dimensions.length, u = y(e.get("axisExpandWidth"), l), A = y(e.get("axisExpandCount") || 0, [
            0,
            c
        ]), h = e.get("axisExpandable") && c > 3 && c > A && A > 1 && u > 0 && s > 0, d = e.get("axisExpandWindow");
        d ? (t = y(d[1] - d[0], l), d[1] = d[0] + t) : (t = y(u * (A - 1), l), (d = [
            u * (e.get("axisExpandCenter") || f(c / 2)) - t / 2
        ])[1] = d[0] + t);
        var v = (s - t) / (c - A);
        v < 3 && (v = 0);
        var m = [
            f(g(d[0] / u, 1)) + 1,
            p(g(d[1] / u, 1)) - 1
        ], w = v / u * d[0];
        return {
            layout: a,
            pixelDimIndex: o,
            layoutBase: n[i[o]],
            layoutLength: s,
            axisBase: n[i[1 - o]],
            axisLength: n[r[1 - o]],
            axisExpandable: h,
            axisExpandWidth: u,
            axisCollapseWidth: v,
            axisExpandWindow: d,
            axisCount: c,
            winInnerIndices: m,
            axisExpandWindow0Pos: w
        };
    },
    _layoutAxes: function() {
        var t = this._rect, e = this._axesMap, n = this.dimensions, i = this._makeLayoutInfo(), a = i.layout;
        e.each(function(t) {
            var e = [
                0,
                i.axisLength
            ], n = t.inverse ? 1 : 0;
            t.setExtent(e[n], e[1 - n]);
        });
        A(n, function(e, n) {
            var o = (i.axisExpandable ? b : w)(n, i), s = {
                horizontal: {
                    x: o.position,
                    y: i.axisLength
                },
                vertical: {
                    x: 0,
                    y: o.position
                }
            }, l = {
                horizontal: v / 2,
                vertical: 0
            }, c = [
                s[a].x + t.x,
                s[a].y + t.y
            ], u = l[a], A = r.create();
            r.rotate(A, A, u);
            r.translate(A, A, c);
            this._axesLayout[e] = {
                position: c,
                rotation: u,
                transform: A,
                axisNameAvailableWidth: o.axisNameAvailableWidth,
                axisLabelShow: o.axisLabelShow,
                nameTruncateMaxWidth: o.nameTruncateMaxWidth,
                tickDirection: 1,
                labelDirection: 1
            };
        }, this);
    },
    getAxis: function(t) {
        return this._axesMap.get(t);
    },
    dataToPoint: function(t, e) {
        return this.axisCoordToPoint(this._axesMap.get(e).dataToCoord(t), e);
    },
    eachActiveState: function(t, e, n, r) {
        null == n && (n = 0);
        null == r && (r = t.count());
        var a = this._axesMap, o = this.dimensions, s = [], l = [];
        i.each(o, function(e) {
            s.push(t.mapDimension(e));
            l.push(a.get(e).model);
        });
        for(var c = this.hasAxisBrushed(), u = n; u < r; u++){
            var A;
            if (c) {
                A = "active";
                for(var h = t.getValues(s, u), d = 0, f = o.length; d < f; d++){
                    if ("inactive" === l[d].getActiveState(h[d])) {
                        A = "inactive";
                        break;
                    }
                }
            } else A = "normal";
            e(A, u);
        }
    },
    hasAxisBrushed: function() {
        for(var t = this.dimensions, e = this._axesMap, n = !1, i = 0, r = t.length; i < r; i++)"normal" !== e.get(t[i]).model.getActiveState() && (n = !0);
        return n;
    },
    axisCoordToPoint: function(t, e) {
        var n = this._axesLayout[e];
        return l.applyTransform([
            t,
            0
        ], n.transform);
    },
    getAxisLayout: function(t) {
        return i.clone(this._axesLayout[t]);
    },
    getSlidedAxisExpandWindow: function(t) {
        var e = this._makeLayoutInfo(), n = e.pixelDimIndex, i = e.axisExpandWindow.slice(), r = i[1] - i[0], a = [
            0,
            e.axisExpandWidth * (e.axisCount - 1)
        ];
        if (!this.containPoint(t)) return {
            behavior: "none",
            axisExpandWindow: i
        };
        var o, s = t[n] - e.layoutBase - e.axisExpandWindow0Pos, l = "slide", c = e.axisCollapseWidth, A = this._model.get("axisExpandSlideTriggerArea"), f = null != A[0];
        if (c) f && c && s < r * A[0] ? (l = "jump", o = s - r * A[2]) : f && c && s > r * (1 - A[0]) ? (l = "jump", o = s - r * (1 - A[2])) : (o = s - r * A[1]) >= 0 && (o = s - r * (1 - A[1])) <= 0 && (o = 0), (o *= e.axisExpandWidth / c) ? u(o, i, a, "all") : l = "none";
        else {
            r = i[1] - i[0];
            (i = [
                d(0, a[1] * s / r - r / 2)
            ])[1] = h(a[1], i[0] + r);
            i[0] = i[1] - r;
        }
        return {
            axisExpandWindow: i,
            behavior: l
        };
    }
};
var x = m;
module.exports = x;
