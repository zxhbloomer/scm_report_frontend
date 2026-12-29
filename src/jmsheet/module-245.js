var i = require("./module-3.js"), r = require("./module-171.js"), a = require("./module-114.js"), o = require("./module-520.js");
function s(t) {
    this.pointerChecker;
    this._zr = t;
    this._opt = {};
    var e = i.bind, n = e(l, this), a = e(c, this), o = e(u, this), s = e(A, this), d = e(h, this);
    r.call(this);
    this.setPointerChecker = function(t) {
        this.pointerChecker = t;
    };
    this.enable = function(e, r) {
        this.disable();
        this._opt = i.defaults(i.clone(r) || {}, {
            zoomOnMouseWheel: !0,
            moveOnMouseMove: !0,
            moveOnMouseWheel: !1,
            preventDefaultMouseMove: !0
        });
        null == e && (e = !0);
        !0 !== e && "move" !== e && "pan" !== e || (t.on("mousedown", n), t.on("mousemove", a), t.on("mouseup", o));
        !0 !== e && "scale" !== e && "zoom" !== e || (t.on("mousewheel", s), t.on("pinch", d));
    };
    this.disable = function() {
        t.off("mousedown", n);
        t.off("mousemove", a);
        t.off("mouseup", o);
        t.off("mousewheel", s);
        t.off("pinch", d);
    };
    this.dispose = this.disable;
    this.isDragging = function() {
        return this._dragging;
    };
    this.isPinching = function() {
        return this._pinching;
    };
}
function l(t) {
    if (!(a.isMiddleOrRightButtonOnMouseUpDown(t) || t.target && t.target.draggable)) {
        var e = t.offsetX, n = t.offsetY;
        this.pointerChecker && this.pointerChecker(t, e, n) && (this._x = e, this._y = n, this._dragging = !0);
    }
}
function c(t) {
    if (this._dragging && p("moveOnMouseMove", t, this._opt) && "pinch" !== t.gestureEvent && !o.isTaken(this._zr, "globalPan")) {
        var e = t.offsetX, n = t.offsetY, i = this._x, r = this._y, s = e - i, l = n - r;
        this._x = e;
        this._y = n;
        this._opt.preventDefaultMouseMove && a.stop(t.event);
        f(this, "pan", "moveOnMouseMove", t, {
            dx: s,
            dy: l,
            oldX: i,
            oldY: r,
            newX: e,
            newY: n
        });
    }
}
function u(t) {
    a.isMiddleOrRightButtonOnMouseUpDown(t) || (this._dragging = !1);
}
function A(t) {
    var e = p("zoomOnMouseWheel", t, this._opt), n = p("moveOnMouseWheel", t, this._opt), i = t.wheelDelta, r = Math.abs(i), a = t.offsetX, o = t.offsetY;
    if (0 !== i && (e || n)) {
        if (e) {
            var s = r > 3 ? 1.4 : r > 1 ? 1.2 : 1.1;
            d(this, "zoom", "zoomOnMouseWheel", t, {
                scale: i > 0 ? s : 1 / s,
                originX: a,
                originY: o
            });
        }
        if (n) {
            var l = Math.abs(i);
            d(this, "scrollMove", "moveOnMouseWheel", t, {
                scrollDelta: (i > 0 ? 1 : -1) * (l > 3 ? .4 : l > 1 ? .15 : .05),
                originX: a,
                originY: o
            });
        }
    }
}
function h(t) {
    o.isTaken(this._zr, "globalPan") || d(this, "zoom", null, t, {
        scale: t.pinchScale > 1 ? 1.1 : 1 / 1.1,
        originX: t.pinchX,
        originY: t.pinchY
    });
}
function d(t, e, n, i, r) {
    t.pointerChecker && t.pointerChecker(i, r.originX, r.originY) && (a.stop(i.event), f(t, e, n, i, r));
}
function f(t, e, n, r, a) {
    a.isAvailableBehavior = i.bind(p, null, n, r);
    t.trigger(e, a);
}
function p(t, e, n) {
    var r = n[t];
    return !t || r && (!i.isString(r) || e.event[r + "Key"]);
}
i.mixin(s, r);
var g = s;
module.exports = g;
