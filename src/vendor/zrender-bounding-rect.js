import * as s from "./zrender-vector2.js";
import * as l from "./zrender-matrix2.js";
var i, r, a, o, c = s.applyTransform, u = Math.min, A = Math.max;
function h(t, e, n, i) {
    n < 0 && (t += n, n = -n);
    i < 0 && (e += i, i = -i);
    this.x = t;
    this.y = e;
    this.width = n;
    this.height = i;
}
h.prototype = {
    constructor: h,
    union: function(t) {
        var e = u(t.x, this.x), n = u(t.y, this.y);
        this.width = A(t.x + t.width, this.x + this.width) - e;
        this.height = A(t.y + t.height, this.y + this.height) - n;
        this.x = e;
        this.y = n;
    },
    applyTransform: (i = [], r = [], a = [], o = [], function(t) {
        if (t) {
            i[0] = a[0] = this.x;
            i[1] = o[1] = this.y;
            r[0] = o[0] = this.x + this.width;
            r[1] = a[1] = this.y + this.height;
            c(i, i, t);
            c(r, r, t);
            c(a, a, t);
            c(o, o, t);
            this.x = u(i[0], r[0], a[0], o[0]);
            this.y = u(i[1], r[1], a[1], o[1]);
            var e = A(i[0], r[0], a[0], o[0]), n = A(i[1], r[1], a[1], o[1]);
            this.width = e - this.x;
            this.height = n - this.y;
        }
    }),
    calculateTransform: function(t) {
        var e = this, n = t.width / e.width, i = t.height / e.height, r = l.create();
        return l.translate(r, r, [
            -e.x,
            -e.y
        ]), l.scale(r, r, [
            n,
            i
        ]), l.translate(r, r, [
            t.x,
            t.y
        ]), r;
    },
    intersect: function(t) {
        if (!t) return !1;
        t instanceof h || (t = h.create(t));
        var e = this, n = e.x, i = e.x + e.width, r = e.y, a = e.y + e.height, o = t.x, s = t.x + t.width, l = t.y, c = t.y + t.height;
        return !(i < o || s < n || a < l || c < r);
    },
    contain: function(t, e) {
        var n = this;
        return t >= n.x && t <= n.x + n.width && e >= n.y && e <= n.y + n.height;
    },
    clone: function() {
        return new h(this.x, this.y, this.width, this.height);
    },
    copy: function(t) {
        this.x = t.x;
        this.y = t.y;
        this.width = t.width;
        this.height = t.height;
    },
    plain: function() {
        return {
            x: this.x,
            y: this.y,
            width: this.width,
            height: this.height
        };
    }
};
h.create = function(t) {
    return new h(t.x, t.y, t.width, t.height);
};
var d = h;
export default d;
