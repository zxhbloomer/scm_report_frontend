import * as i from "./zrender-bezier-curve-math.js";
import * as r from "./zrender-vector2.js";
import * as a from "./zrender-path-projection-bounds.js";
import o from "./zrender-bounding-rect.js";
import * as _config198 from "./zrender-runtime-config.js";
var s = _config198.devicePixelRatio, l = {
    M: 1,
    L: 2,
    C: 3,
    Q: 4,
    A: 5,
    Z: 6,
    R: 7
}, c = [], u = [], A = [], h = [], d = Math.min, f = Math.max, p = Math.cos, g = Math.sin, v = Math.sqrt, m = Math.abs, y = "undefined" != typeof Float32Array, w = function(t) {
    this._saveData = !t;
    this._saveData && (this.data = []);
    this._ctx = null;
};
w.prototype = {
    constructor: w,
    _xi: 0,
    _yi: 0,
    _x0: 0,
    _y0: 0,
    _ux: 0,
    _uy: 0,
    _len: 0,
    _lineDash: null,
    _dashOffset: 0,
    _dashIdx: 0,
    _dashSum: 0,
    setScale: function(t, e, n) {
        n = n || 0;
        this._ux = m(n / s / t) || 0;
        this._uy = m(n / s / e) || 0;
    },
    getContext: function() {
        return this._ctx;
    },
    beginPath: function(t) {
        return this._ctx = t, t && t.beginPath(), t && (this.dpr = t.dpr), this._saveData && (this._len = 0), this._lineDash && (this._lineDash = null, this._dashOffset = 0), this;
    },
    moveTo: function(t, e) {
        return this.addData(l.M, t, e), this._ctx && this._ctx.moveTo(t, e), this._x0 = t, this._y0 = e, this._xi = t, this._yi = e, this;
    },
    lineTo: function(t, e) {
        var n = m(t - this._xi) > this._ux || m(e - this._yi) > this._uy || this._len < 5;
        return this.addData(l.L, t, e), this._ctx && n && (this._needsDash() ? this._dashedLineTo(t, e) : this._ctx.lineTo(t, e)), n && (this._xi = t, this._yi = e), this;
    },
    bezierCurveTo: function(t, e, n, i, r, a) {
        return this.addData(l.C, t, e, n, i, r, a), this._ctx && (this._needsDash() ? this._dashedBezierTo(t, e, n, i, r, a) : this._ctx.bezierCurveTo(t, e, n, i, r, a)), this._xi = r, this._yi = a, this;
    },
    quadraticCurveTo: function(t, e, n, i) {
        return this.addData(l.Q, t, e, n, i), this._ctx && (this._needsDash() ? this._dashedQuadraticTo(t, e, n, i) : this._ctx.quadraticCurveTo(t, e, n, i)), this._xi = n, this._yi = i, this;
    },
    arc: function(t, e, n, i, r, a) {
        return this.addData(l.A, t, e, n, n, i, r - i, 0, a ? 0 : 1), this._ctx && this._ctx.arc(t, e, n, i, r, a), this._xi = p(r) * n + t, this._yi = g(r) * n + e, this;
    },
    arcTo: function(t, e, n, i, r) {
        return this._ctx && this._ctx.arcTo(t, e, n, i, r), this;
    },
    rect: function(t, e, n, i) {
        return this._ctx && this._ctx.rect(t, e, n, i), this.addData(l.R, t, e, n, i), this;
    },
    closePath: function() {
        this.addData(l.Z);
        var t = this._ctx, e = this._x0, n = this._y0;
        return t && (this._needsDash() && this._dashedLineTo(e, n), t.closePath()), this._xi = e, this._yi = n, this;
    },
    fill: function(t) {
        t && t.fill();
        this.toStatic();
    },
    stroke: function(t) {
        t && t.stroke();
        this.toStatic();
    },
    setLineDash: function(t) {
        if (t instanceof Array) {
            this._lineDash = t;
            this._dashIdx = 0;
            for(var e = 0, n = 0; n < t.length; n++)e += t[n];
            this._dashSum = e;
        }
        return this;
    },
    setLineDashOffset: function(t) {
        return this._dashOffset = t, this;
    },
    len: function() {
        return this._len;
    },
    setData: function(t) {
        var e = t.length;
        this.data && this.data.length === e || !y || (this.data = new Float32Array(e));
        for(var n = 0; n < e; n++)this.data[n] = t[n];
        this._len = e;
    },
    appendPath: function(t) {
        t instanceof Array || (t = [
            t
        ]);
        for(var e = t.length, n = 0, i = this._len, r = 0; r < e; r++)n += t[r].len();
        y && this.data instanceof Float32Array && (this.data = new Float32Array(i + n));
        for(r = 0; r < e; r++)for(var a = t[r].data, o = 0; o < a.length; o++)this.data[i++] = a[o];
        this._len = i;
    },
    addData: function(t) {
        if (this._saveData) {
            var e = this.data;
            this._len + arguments.length > e.length && (this._expandData(), e = this.data);
            for(var n = 0; n < arguments.length; n++)e[this._len++] = arguments[n];
            this._prevCmd = t;
        }
    },
    _expandData: function() {
        if (!(this.data instanceof Array)) {
            for(var t = [], e = 0; e < this._len; e++)t[e] = this.data[e];
            this.data = t;
        }
    },
    _needsDash: function() {
        return this._lineDash;
    },
    _dashedLineTo: function(t, e) {
        var n, i, r = this._dashSum, a = this._dashOffset, o = this._lineDash, s = this._ctx, l = this._xi, c = this._yi, u = t - l, A = e - c, h = v(u * u + A * A), p = l, g = c, m = o.length;
        for(a < 0 && (a = r + a), p -= (a %= r) * (u /= h), g -= a * (A /= h); u > 0 && p <= t || u < 0 && p >= t || 0 === u && (A > 0 && g <= e || A < 0 && g >= e);)p += u * (n = o[i = this._dashIdx]), g += A * n, this._dashIdx = (i + 1) % m, u > 0 && p < l || u < 0 && p > l || A > 0 && g < c || A < 0 && g > c || s[i % 2 ? "moveTo" : "lineTo"](u >= 0 ? d(p, t) : f(p, t), A >= 0 ? d(g, e) : f(g, e));
        u = p - t;
        A = g - e;
        this._dashOffset = -v(u * u + A * A);
    },
    _dashedBezierTo: function(t, e, n, r, a, o) {
        var s, l, c, u, A, h = this._dashSum, d = this._dashOffset, f = this._lineDash, p = this._ctx, g = this._xi, m = this._yi, y = i.cubicAt, w = 0, b = this._dashIdx, x = f.length, B = 0;
        for(d < 0 && (d = h + d), d %= h, s = 0; s < 1; s += .1)l = y(g, t, n, a, s + .1) - y(g, t, n, a, s), c = y(m, e, r, o, s + .1) - y(m, e, r, o, s), w += v(l * l + c * c);
        for(; b < x && !((B += f[b]) > d); b++);
        for(s = (B - d) / w; s <= 1;)u = y(g, t, n, a, s), A = y(m, e, r, o, s), b % 2 ? p.moveTo(u, A) : p.lineTo(u, A), s += f[b] / w, b = (b + 1) % x;
        b % 2 != 0 && p.lineTo(a, o);
        l = a - u;
        c = o - A;
        this._dashOffset = -v(l * l + c * c);
    },
    _dashedQuadraticTo: function(t, e, n, i) {
        var r = n, a = i;
        n = (n + 2 * t) / 3;
        i = (i + 2 * e) / 3;
        t = (this._xi + 2 * t) / 3;
        e = (this._yi + 2 * e) / 3;
        this._dashedBezierTo(t, e, n, i, r, a);
    },
    toStatic: function() {
        var t = this.data;
        t instanceof Array && (t.length = this._len, y && (this.data = new Float32Array(t)));
    },
    getBoundingRect: function() {
        c[0] = c[1] = A[0] = A[1] = Number.MAX_VALUE;
        u[0] = u[1] = h[0] = h[1] = -Number.MAX_VALUE;
        for(var t = this.data, e = 0, n = 0, i = 0, s = 0, d = 0; d < t.length;){
            var f = t[d++];
            switch(1 === d && (i = e = t[d], s = n = t[d + 1]), f){
                case l.M:
                    e = i = t[d++];
                    n = s = t[d++];
                    A[0] = i;
                    A[1] = s;
                    h[0] = i;
                    h[1] = s;
                    break;
                case l.L:
                    a.fromLine(e, n, t[d], t[d + 1], A, h);
                    e = t[d++];
                    n = t[d++];
                    break;
                case l.C:
                    a.fromCubic(e, n, t[d++], t[d++], t[d++], t[d++], t[d], t[d + 1], A, h);
                    e = t[d++];
                    n = t[d++];
                    break;
                case l.Q:
                    a.fromQuadratic(e, n, t[d++], t[d++], t[d], t[d + 1], A, h);
                    e = t[d++];
                    n = t[d++];
                    break;
                case l.A:
                    var v = t[d++], m = t[d++], y = t[d++], w = t[d++], b = t[d++], x = t[d++] + b;
                    d += 1;
                    var B = 1 - t[d++];
                    1 === d && (i = p(b) * y + v, s = g(b) * w + m);
                    a.fromArc(v, m, y, w, b, x, B, A, h);
                    e = p(x) * y + v;
                    n = g(x) * w + m;
                    break;
                case l.R:
                    i = e = t[d++];
                    s = n = t[d++];
                    var C = t[d++], _ = t[d++];
                    a.fromLine(i, s, i + C, s + _, A, h);
                    break;
                case l.Z:
                    e = i;
                    n = s;
            }
            r.min(c, c, A);
            r.max(u, u, h);
        }
        return 0 === d && (c[0] = c[1] = u[0] = u[1] = 0), new o(c[0], c[1], u[0] - c[0], u[1] - c[1]);
    },
    rebuildPath: function(t) {
        for(var e, n, i, r, a, o, s = this.data, c = this._ux, u = this._uy, A = this._len, h = 0; h < A;){
            var d = s[h++];
            switch(1 === h && (e = i = s[h], n = r = s[h + 1]), d){
                case l.M:
                    e = i = s[h++];
                    n = r = s[h++];
                    t.moveTo(i, r);
                    break;
                case l.L:
                    a = s[h++];
                    o = s[h++];
                    (m(a - i) > c || m(o - r) > u || h === A - 1) && (t.lineTo(a, o), i = a, r = o);
                    break;
                case l.C:
                    t.bezierCurveTo(s[h++], s[h++], s[h++], s[h++], s[h++], s[h++]);
                    i = s[h - 2];
                    r = s[h - 1];
                    break;
                case l.Q:
                    t.quadraticCurveTo(s[h++], s[h++], s[h++], s[h++]);
                    i = s[h - 2];
                    r = s[h - 1];
                    break;
                case l.A:
                    var f = s[h++], v = s[h++], y = s[h++], w = s[h++], b = s[h++], x = s[h++], B = s[h++], C = s[h++], _ = y > w ? y : w, S = y > w ? 1 : y / w, k = y > w ? w / y : 1, I = b + x;
                    Math.abs(y - w) > .001 ? (t.translate(f, v), t.rotate(B), t.scale(S, k), t.arc(0, 0, _, b, I, 1 - C), t.scale(1 / S, 1 / k), t.rotate(-B), t.translate(-f, -v)) : t.arc(f, v, _, b, I, 1 - C);
                    1 === h && (e = p(b) * y + f, n = g(b) * w + v);
                    i = p(I) * y + f;
                    r = g(I) * w + v;
                    break;
                case l.R:
                    e = i = s[h];
                    n = r = s[h + 1];
                    t.rect(s[h++], s[h++], s[h++], s[h++]);
                    break;
                case l.Z:
                    t.closePath();
                    i = e;
                    r = n;
            }
        }
    }
};
w.CMD = l;
var b = w;
export default b;
