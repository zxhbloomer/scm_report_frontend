function n() {
    this.on("mousedown", this._dragStart, this);
    this.on("mousemove", this._drag, this);
    this.on("mouseup", this._dragEnd, this);
}
function i(t, e) {
    return {
        target: t,
        topTarget: e && e.topTarget
    };
}
n.prototype = {
    constructor: n,
    _dragStart: function(t) {
        for(var e = t.target; e && !e.draggable;)e = e.parent;
        e && (this._draggingTarget = e, e.dragging = !0, this._x = t.offsetX, this._y = t.offsetY, this.dispatchToElement(i(e, t), "dragstart", t.event));
    },
    _drag: function(t) {
        var e = this._draggingTarget;
        if (e) {
            var n = t.offsetX, r = t.offsetY, a = n - this._x, o = r - this._y;
            this._x = n;
            this._y = r;
            e.drift(a, o, t);
            this.dispatchToElement(i(e, t), "drag", t.event);
            var s = this.findHover(n, r, e).target, l = this._dropTarget;
            this._dropTarget = s;
            e !== s && (l && s !== l && this.dispatchToElement(i(l, t), "dragleave", t.event), s && s !== l && this.dispatchToElement(i(s, t), "dragenter", t.event));
        }
    },
    _dragEnd: function(t) {
        var e = this._draggingTarget;
        e && (e.dragging = !1);
        this.dispatchToElement(i(e, t), "dragend", t.event);
        this._dropTarget && this.dispatchToElement(i(this._dropTarget, t), "drop", t.event);
        this._draggingTarget = null;
        this._dropTarget = null;
    }
};
var r = n;
export default  r;
