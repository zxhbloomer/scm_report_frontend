import * as i from "../vendor/zrender-matrix2.js";
import * as r from "../vendor/zrender-vector2.js";
var a = i.identity, o = 5e-5;
function s(t) {
    return t > o || t < -5e-5;
}
var l = function(t) {
    (t = t || {}).position || (this.position = [
        0,
        0
    ]);
    null == t.rotation && (this.rotation = 0);
    t.scale || (this.scale = [
        1,
        1
    ]);
    this.origin = this.origin || null;
}, c = l.prototype;
c.transform = null;
c.needLocalTransform = function() {
    return s(this.rotation) || s(this.position[0]) || s(this.position[1]) || s(this.scale[0] - 1) || s(this.scale[1] - 1);
};
var u = [];
c.updateTransform = function() {
    var t = this.parent, e = t && t.transform, n = this.needLocalTransform(), r = this.transform;
    if (n || e) {
        r = r || i.create();
        n ? this.getLocalTransform(r) : a(r);
        e && (n ? i.mul(r, t.transform, r) : i.copy(r, t.transform));
        this.transform = r;
        var o = this.globalScaleRatio;
        if (null != o && 1 !== o) {
            this.getGlobalScale(u);
            var s = u[0] < 0 ? -1 : 1, l = u[1] < 0 ? -1 : 1, c = ((u[0] - s) * o + s) / u[0] || 0, A = ((u[1] - l) * o + l) / u[1] || 0;
            r[0] *= c;
            r[1] *= c;
            r[2] *= A;
            r[3] *= A;
        }
        this.invTransform = this.invTransform || i.create();
        i.invert(this.invTransform, r);
    } else r && a(r);
};
c.getLocalTransform = function(t) {
    return l.getLocalTransform(this, t);
};
c.setTransform = function(t) {
    var e = this.transform, n = t.dpr || 1;
    e ? t.setTransform(n * e[0], n * e[1], n * e[2], n * e[3], n * e[4], n * e[5]) : t.setTransform(n, 0, 0, n, 0, 0);
};
c.restoreTransform = function(t) {
    var e = t.dpr || 1;
    t.setTransform(e, 0, 0, e, 0, 0);
};
var A = [], h = i.create();
c.setLocalTransform = function(t) {
    if (t) {
        var e = t[0] * t[0] + t[1] * t[1], n = t[2] * t[2] + t[3] * t[3], i = this.position, r = this.scale;
        s(e - 1) && (e = Math.sqrt(e));
        s(n - 1) && (n = Math.sqrt(n));
        t[0] < 0 && (e = -e);
        t[3] < 0 && (n = -n);
        i[0] = t[4];
        i[1] = t[5];
        r[0] = e;
        r[1] = n;
        this.rotation = Math.atan2(-t[1] / n, t[0] / e);
    }
};
c.decomposeTransform = function() {
    if (this.transform) {
        var t = this.parent, e = this.transform;
        t && t.transform && (i.mul(A, t.invTransform, e), e = A);
        var n = this.origin;
        n && (n[0] || n[1]) && (h[4] = n[0], h[5] = n[1], i.mul(A, e, h), A[4] -= n[0], A[5] -= n[1], e = A);
        this.setLocalTransform(e);
    }
};
c.getGlobalScale = function(t) {
    var e = this.transform;
    return t = t || [], e ? (t[0] = Math.sqrt(e[0] * e[0] + e[1] * e[1]), t[1] = Math.sqrt(e[2] * e[2] + e[3] * e[3]), e[0] < 0 && (t[0] = -t[0]), e[3] < 0 && (t[1] = -t[1]), t) : (t[0] = 1, t[1] = 1, t);
};
c.transformCoordToLocal = function(t, e) {
    var n = [
        t,
        e
    ], i = this.invTransform;
    return i && r.applyTransform(n, n, i), n;
};
c.transformCoordToGlobal = function(t, e) {
    var n = [
        t,
        e
    ], i = this.transform;
    return i && r.applyTransform(n, n, i), n;
};
l.getLocalTransform = function(t, e) {
    a(e = e || []);
    var n = t.origin, r = t.scale || [
        1,
        1
    ], o = t.rotation || 0, s = t.position || [
        0,
        0
    ];
    return n && (e[4] -= n[0], e[5] -= n[1]), i.scale(e, e, r), o && i.rotate(e, e, o), n && (e[4] += n[0], e[5] += n[1]), e[4] += s[0], e[5] += s[1], e;
};
var d = l;
export default d;
