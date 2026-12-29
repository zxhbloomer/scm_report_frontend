var i = require("./module-3.js"), r = require("./module-130.js"), a = require("./module-32.js"), o = require("./module-293.js"), s = require("./module-114.js"), l = require("./module-149.js"), c = (0, require("./module-47.js").makeInner)(), u = i.clone, A = i.bind;
function h() {}
function d(t, e, n, i) {
    f(c(n).lastProp, i) || (c(n).lastProp = i, e ? a.updateProps(n, i, t) : (n.stopAnimation(), n.attr(i)));
}
function f(t, e) {
    if (i.isObject(t) && i.isObject(e)) {
        var n = !0;
        return i.each(e, function(e, i) {
            n = n && f(t[i], e);
        }), !!n;
    }
    return t === e;
}
function p(t, e) {
    t[e.get("label.show") ? "show" : "hide"]();
}
function g(t) {
    return {
        position: t.position.slice(),
        rotation: t.rotation || 0
    };
}
function v(t, e, n) {
    var i = e.get("z"), r = e.get("zlevel");
    t && t.traverse(function(t) {
        "group" !== t.type && (null != i && (t.z = i), null != r && (t.zlevel = r), t.silent = n);
    });
}
h.prototype = {
    _group: null,
    _lastGraphicKey: null,
    _handle: null,
    _dragging: !1,
    _lastValue: null,
    _lastStatus: null,
    _payloadInfo: null,
    animationThreshold: 15,
    render: function(t, e, n, r) {
        var o = e.get("value"), s = e.get("status");
        if (this._axisModel = t, this._axisPointerModel = e, this._api = n, r || this._lastValue !== o || this._lastStatus !== s) {
            this._lastValue = o;
            this._lastStatus = s;
            var l = this._group, c = this._handle;
            if (!s || "hide" === s) return l && l.hide(), void (c && c.hide());
            l && l.show();
            c && c.show();
            var u = {};
            this.makeElOption(u, o, t, e, n);
            var A = u.graphicKey;
            A !== this._lastGraphicKey && this.clear(n);
            this._lastGraphicKey = A;
            var h = this._moveAnimation = this.determineAnimation(t, e);
            if (l) {
                var f = i.curry(d, e, h);
                this.updatePointerEl(l, u, f, e);
                this.updateLabelEl(l, u, f, e);
            } else l = this._group = new a.Group, this.createPointerEl(l, u, t, e), this.createLabelEl(l, u, t, e), n.getZr().add(l);
            v(l, e, !0);
            this._renderHandle(o);
        }
    },
    remove: function(t) {
        this.clear(t);
    },
    dispose: function(t) {
        this.clear(t);
    },
    determineAnimation: function(t, e) {
        var n = e.get("animation"), i = t.axis, r = "category" === i.type, a = e.get("snap");
        if (!a && !r) return !1;
        if ("auto" === n || null == n) {
            var s = this.animationThreshold;
            if (r && i.getBandWidth() > s) return !0;
            if (a) {
                var l = o.getAxisInfo(t).seriesDataCount, c = i.getExtent();
                return Math.abs(c[0] - c[1]) / l > s;
            }
            return !1;
        }
        return !0 === n;
    },
    makeElOption: function(t, e, n, i, r) {},
    createPointerEl: function(t, e, n, i) {
        var r = e.pointer;
        if (r) {
            var o = c(t).pointerEl = new a[r.type](u(e.pointer));
            t.add(o);
        }
    },
    createLabelEl: function(t, e, n, i) {
        if (e.label) {
            var r = c(t).labelEl = new a.Rect(u(e.label));
            t.add(r);
            p(r, i);
        }
    },
    updatePointerEl: function(t, e, n) {
        var i = c(t).pointerEl;
        i && e.pointer && (i.setStyle(e.pointer.style), n(i, {
            shape: e.pointer.shape
        }));
    },
    updateLabelEl: function(t, e, n, i) {
        var r = c(t).labelEl;
        r && (r.setStyle(e.label.style), n(r, {
            shape: e.label.shape,
            position: e.label.position
        }), p(r, i));
    },
    _renderHandle: function(t) {
        if (!this._dragging && this.updateHandleTransform) {
            var e, n = this._axisPointerModel, r = this._api.getZr(), o = this._handle, c = n.getModel("handle"), u = n.get("status");
            if (!c.get("show") || !u || "hide" === u) return o && r.remove(o), void (this._handle = null);
            this._handle || (e = !0, o = this._handle = a.createIcon(c.get("icon"), {
                cursor: "move",
                draggable: !0,
                onmousemove: function(t) {
                    s.stop(t.event);
                },
                onmousedown: A(this._onHandleDragMove, this, 0, 0),
                drift: A(this._onHandleDragMove, this),
                ondragend: A(this._onHandleDragEnd, this)
            }), r.add(o));
            v(o, n, !1);
            o.setStyle(c.getItemStyle(null, [
                "color",
                "borderColor",
                "borderWidth",
                "opacity",
                "shadowColor",
                "shadowBlur",
                "shadowOffsetX",
                "shadowOffsetY"
            ]));
            var h = c.get("size");
            i.isArray(h) || (h = [
                h,
                h
            ]);
            o.attr("scale", [
                h[0] / 2,
                h[1] / 2
            ]);
            l.createOrUpdate(this, "_doDispatchAxisPointer", c.get("throttle") || 0, "fixRate");
            this._moveHandleToValue(t, e);
        }
    },
    _moveHandleToValue: function(t, e) {
        d(this._axisPointerModel, !e && this._moveAnimation, this._handle, g(this.getHandleTransform(t, this._axisModel, this._axisPointerModel)));
    },
    _onHandleDragMove: function(t, e) {
        var n = this._handle;
        if (n) {
            this._dragging = !0;
            var i = this.updateHandleTransform(g(n), [
                t,
                e
            ], this._axisModel, this._axisPointerModel);
            this._payloadInfo = i;
            n.stopAnimation();
            n.attr(g(i));
            c(n).lastProp = null;
            this._doDispatchAxisPointer();
        }
    },
    _doDispatchAxisPointer: function() {
        if (this._handle) {
            var t = this._payloadInfo, e = this._axisModel;
            this._api.dispatchAction({
                type: "updateAxisPointer",
                x: t.cursorPoint[0],
                y: t.cursorPoint[1],
                tooltipOption: t.tooltipOption,
                axesInfo: [
                    {
                        axisDim: e.axis.dim,
                        axisIndex: e.componentIndex
                    }
                ]
            });
        }
    },
    _onHandleDragEnd: function(t) {
        if (this._dragging = !1, this._handle) {
            var e = this._axisPointerModel.get("value");
            this._moveHandleToValue(e);
            this._api.dispatchAction({
                type: "hideTip"
            });
        }
    },
    getHandleTransform: null,
    updateHandleTransform: null,
    clear: function(t) {
        this._lastValue = null;
        this._lastStatus = null;
        var e = t.getZr(), n = this._group, i = this._handle;
        e && n && (this._lastGraphicKey = null, n && e.remove(n), i && e.remove(i), this._group = null, this._handle = null, this._payloadInfo = null);
    },
    doClear: function() {},
    buildLabel: function(t, e, n) {
        return {
            x: t[n = n || 0],
            y: t[1 - n],
            width: e[n],
            height: e[1 - n]
        };
    }
};
h.prototype.constructor = h;
r.enableClassExtend(h);
var m = h;
module.exports = m;
