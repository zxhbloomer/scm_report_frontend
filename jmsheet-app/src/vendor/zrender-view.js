import * as i from "./zrender-util.js";
import * as r from "./zrender-vector2.js";
import * as a from "./zrender-matrix2.js";
import o from "./zrender-bounding-rect.js";
import s from "./zrender-transformable.js";
var l = r.applyTransform;
function c() {
    s.call(this);
}
function u(t) {
    this.name = t;
    this.zoomLimit;
    s.call(this);
    this._roamTransformable = new c;
    this._rawTransformable = new c;
    this._center;
    this._zoom;
}
function A(t, e, n, i) {
    var r = n.seriesModel, a = r ? r.coordinateSystem : null;
    return a === this ? a[t](i) : null;
}
i.mixin(c, s);
u.prototype = {
    constructor: u,
    type: "view",
    dimensions: [
        "x",
        "y"
    ],
    setBoundingRect: function(t, e, n, i) {
        return this._rect = new o(t, e, n, i), this._rect;
    },
    getBoundingRect: function() {
        return this._rect;
    },
    setViewRect: function(t, e, n, i) {
        this.transformTo(t, e, n, i);
        this._viewRect = new o(t, e, n, i);
    },
    transformTo: function(t, e, n, i) {
        var r = this.getBoundingRect(), a = this._rawTransformable;
        a.transform = r.calculateTransform(new o(t, e, n, i));
        a.decomposeTransform();
        this._updateTransform();
    },
    setCenter: function(t) {
        t && (this._center = t, this._updateCenterAndZoom());
    },
    setZoom: function(t) {
        t = t || 1;
        var e = this.zoomLimit;
        e && (null != e.max && (t = Math.min(e.max, t)), null != e.min && (t = Math.max(e.min, t)));
        this._zoom = t;
        this._updateCenterAndZoom();
    },
    getDefaultCenter: function() {
        var t = this.getBoundingRect();
        return [
            t.x + t.width / 2,
            t.y + t.height / 2
        ];
    },
    getCenter: function() {
        return this._center || this.getDefaultCenter();
    },
    getZoom: function() {
        return this._zoom || 1;
    },
    getRoamTransform: function() {
        return this._roamTransformable.getLocalTransform();
    },
    _updateCenterAndZoom: function() {
        var t = this._rawTransformable.getLocalTransform(), e = this._roamTransformable, n = this.getDefaultCenter(), i = this.getCenter(), a = this.getZoom();
        i = r.applyTransform([], i, t);
        n = r.applyTransform([], n, t);
        e.origin = i;
        e.position = [
            n[0] - i[0],
            n[1] - i[1]
        ];
        e.scale = [
            a,
            a
        ];
        this._updateTransform();
    },
    _updateTransform: function() {
        var t = this._roamTransformable, e = this._rawTransformable;
        e.parent = t;
        t.updateTransform();
        e.updateTransform();
        a.copy(this.transform || (this.transform = []), e.transform || a.create());
        this._rawTransform = e.getLocalTransform();
        this.invTransform = this.invTransform || [];
        a.invert(this.invTransform, this.transform);
        this.decomposeTransform();
    },
    getTransformInfo: function() {
        var t = this._roamTransformable.transform, e = this._rawTransformable;
        return {
            roamTransform: t ? i.slice(t) : a.create(),
            rawScale: i.slice(e.scale),
            rawPosition: i.slice(e.position)
        };
    },
    getViewRect: function() {
        return this._viewRect;
    },
    getViewRectAfterRoam: function() {
        var t = this.getBoundingRect().clone();
        return t.applyTransform(this.transform), t;
    },
    dataToPoint: function(t, e, n) {
        var i = e ? this._rawTransform : this.transform;
        return n = n || [], i ? l(n, t, i) : r.copy(n, t);
    },
    pointToData: function(t) {
        var e = this.invTransform;
        return e ? l([], t, e) : [
            t[0],
            t[1]
        ];
    },
    convertToPixel: i.curry(A, "dataToPoint"),
    convertFromPixel: i.curry(A, "pointToData"),
    containPoint: function(t) {
        return this.getViewRectAfterRoam().contain(t[0], t[1]);
    }
};
i.mixin(u, s);
var h = u;
export default h;
