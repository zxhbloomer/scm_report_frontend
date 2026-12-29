var i = require("./module-3.js"), r = require("./module-116.js"), a = require("./module-32.js"), o = require("./module-72.js"), s = require("./module-240.js").createClipPath, l = [
    "itemStyle"
], c = [
    "emphasis",
    "itemStyle"
], u = [
    "color",
    "color0",
    "borderColor",
    "borderColor0"
], A = r.extend({
    type: "candlestick",
    render: function(t, e, n) {
        this.group.removeClipPath();
        this._updateDrawMode(t);
        this._isLargeDraw ? this._renderLarge(t) : this._renderNormal(t);
    },
    incrementalPrepareRender: function(t, e, n) {
        this._clear();
        this._updateDrawMode(t);
    },
    incrementalRender: function(t, e, n, i) {
        this._isLargeDraw ? this._incrementalRenderLarge(t, e) : this._incrementalRenderNormal(t, e);
    },
    _updateDrawMode: function(t) {
        var e = t.pipelineContext.large;
        (null == this._isLargeDraw || e ^ this._isLargeDraw) && (this._isLargeDraw = e, this._clear());
    },
    _renderNormal: function(t) {
        var e = t.getData(), n = this._data, i = this.group, r = e.getLayout("isSimpleBox"), o = t.get("clip", !0), s = t.coordinateSystem, l = s.getArea && s.getArea();
        this._data || i.removeAll();
        e.diff(n).add(function(n) {
            if (e.hasValue(n)) {
                var s, c = e.getItemLayout(n);
                if (o && f(l, c)) return;
                s = d(c, n, !0);
                a.initProps(s, {
                    shape: {
                        points: c.ends
                    }
                }, t, n);
                p(s, e, n, r);
                i.add(s);
                e.setItemGraphicEl(n, s);
            }
        }).update(function(s, c) {
            var u = n.getItemGraphicEl(c);
            if (e.hasValue(s)) {
                var A = e.getItemLayout(s);
                o && f(l, A) ? i.remove(u) : (u ? a.updateProps(u, {
                    shape: {
                        points: A.ends
                    }
                }, t, s) : u = d(A, s), p(u, e, s, r), i.add(u), e.setItemGraphicEl(s, u));
            } else i.remove(u);
        }).remove(function(t) {
            var e = n.getItemGraphicEl(t);
            e && i.remove(e);
        }).execute();
        this._data = e;
    },
    _renderLarge: function(t) {
        this._clear();
        m(t, this.group);
        var e = t.get("clip", !0) ? s(t.coordinateSystem, !1, t) : null;
        e ? this.group.setClipPath(e) : this.group.removeClipPath();
    },
    _incrementalRenderNormal: function(t, e) {
        for(var n, i = e.getData(), r = i.getLayout("isSimpleBox"); null != (n = t.next());){
            var a;
            p(a = d(i.getItemLayout(n), n), i, n, r);
            a.incremental = !0;
            this.group.add(a);
        }
    },
    _incrementalRenderLarge: function(t, e) {
        m(e, this.group, !0);
    },
    remove: function(t) {
        this._clear();
    },
    _clear: function() {
        this.group.removeAll();
        this._data = null;
    },
    dispose: i.noop
}), h = o.extend({
    type: "normalCandlestickBox",
    shape: {},
    buildPath: function(t, e) {
        var n = e.points;
        this.__simpleBox ? (t.moveTo(n[4][0], n[4][1]), t.lineTo(n[6][0], n[6][1])) : (t.moveTo(n[0][0], n[0][1]), t.lineTo(n[1][0], n[1][1]), t.lineTo(n[2][0], n[2][1]), t.lineTo(n[3][0], n[3][1]), t.closePath(), t.moveTo(n[4][0], n[4][1]), t.lineTo(n[5][0], n[5][1]), t.moveTo(n[6][0], n[6][1]), t.lineTo(n[7][0], n[7][1]));
    }
});
function d(t, e, n) {
    var i = t.ends;
    return new h({
        shape: {
            points: n ? g(i, t) : i
        },
        z2: 100
    });
}
function f(t, e) {
    for(var n = !0, i = 0; i < e.ends.length; i++)if (t.contain(e.ends[i][0], e.ends[i][1])) {
        n = !1;
        break;
    }
    return n;
}
function p(t, e, n, i) {
    var r = e.getItemModel(n), o = r.getModel(l), s = e.getItemVisual(n, "color"), A = e.getItemVisual(n, "borderColor") || s, h = o.getItemStyle(u);
    t.useStyle(h);
    t.style.strokeNoScale = !0;
    t.style.fill = s;
    t.style.stroke = A;
    t.__simpleBox = i;
    var d = r.getModel(c).getItemStyle();
    a.setHoverStyle(t, d);
}
function g(t, e) {
    return i.map(t, function(t) {
        return (t = t.slice())[1] = e.initBaseline, t;
    });
}
var v = o.extend({
    type: "largeCandlestickBox",
    shape: {},
    buildPath: function(t, e) {
        for(var n = e.points, i = 0; i < n.length;)if (this.__sign === n[i++]) {
            var r = n[i++];
            t.moveTo(r, n[i++]);
            t.lineTo(r, n[i++]);
        } else i += 3;
    }
});
function m(t, e, n) {
    var i = t.getData(), r = i.getLayout("largePoints"), a = new v({
        shape: {
            points: r
        },
        __sign: 1
    });
    e.add(a);
    var o = new v({
        shape: {
            points: r
        },
        __sign: -1
    });
    e.add(o);
    y(1, a, t, i);
    y(-1, o, t, i);
    n && (a.incremental = !0, o.incremental = !0);
}
function y(t, e, n, i) {
    var r = t > 0 ? "P" : "N", a = i.getVisual("borderColor" + r) || i.getVisual("color" + r), o = n.getModel(l).getItemStyle(u);
    e.useStyle(o);
    e.style.fill = null;
    e.style.stroke = a;
}
var w = A;
module.exports = w;
