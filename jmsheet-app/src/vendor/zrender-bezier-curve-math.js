import * as i from "./zrender-vector2.js";
var r = i.create, a = i.distSquare, o = Math.pow, s = Math.sqrt, l = 1e-8, c = 1e-4, u = s(3), A = 1 / 3, h = r(), d = r(), f = r();
function p(t) {
    return t > -l && t < l;
}
function g(t) {
    return t > l || t < -l;
}
function v(t, e, n, i, r) {
    var a = 1 - r;
    return a * a * (a * t + 3 * r * e) + r * r * (r * i + 3 * a * n);
}
function m(t, e, n, i) {
    var r = 1 - i;
    return r * (r * t + 2 * i * e) + i * i * n;
}
export const cubicAt = v;
export const cubicDerivativeAt = function(t, e, n, i, r) {
    var a = 1 - r;
    return 3 * (((e - t) * a + 2 * (n - e) * r) * a + (i - n) * r * r);
};
export const cubicRootAt = function(t, e, n, i, r, a) {
    var l = i + 3 * (e - n) - t, c = 3 * (n - 2 * e + t), h = 3 * (e - t), d = t - r, f = c * c - 3 * l * h, g = c * h - 9 * l * d, v = h * h - 3 * c * d, m = 0;
    if (p(f) && p(g)) {
        if (p(c)) a[0] = 0;
        else (L = -h / c) >= 0 && L <= 1 && (a[m++] = L);
    } else {
        var y = g * g - 4 * f * v;
        if (p(y)) {
            var w = g / f, b = -w / 2;
            (L = -c / l + w) >= 0 && L <= 1 && (a[m++] = L);
            b >= 0 && b <= 1 && (a[m++] = b);
        } else if (y > 0) {
            var x = s(y), B = f * c + 1.5 * l * (-g + x), C = f * c + 1.5 * l * (-g - x);
            (L = (-c - ((B = B < 0 ? -o(-B, A) : o(B, A)) + (C = C < 0 ? -o(-C, A) : o(C, A)))) / (3 * l)) >= 0 && L <= 1 && (a[m++] = L);
        } else {
            var _ = (2 * f * c - 3 * l * g) / (2 * s(f * f * f)), S = Math.acos(_) / 3, k = s(f), I = Math.cos(S), L = (-c - 2 * k * I) / (3 * l), M = (b = (-c + k * (I + u * Math.sin(S))) / (3 * l), (-c + k * (I - u * Math.sin(S))) / (3 * l));
            L >= 0 && L <= 1 && (a[m++] = L);
            b >= 0 && b <= 1 && (a[m++] = b);
            M >= 0 && M <= 1 && (a[m++] = M);
        }
    }
    return m;
};
export const cubicExtrema = function(t, e, n, i, r) {
    var a = 6 * n - 12 * e + 6 * t, o = 9 * e + 3 * i - 3 * t - 9 * n, l = 3 * e - 3 * t, c = 0;
    if (p(o)) {
        if (g(a)) (A = -l / a) >= 0 && A <= 1 && (r[c++] = A);
    } else {
        var u = a * a - 4 * o * l;
        if (p(u)) r[0] = -a / (2 * o);
        else if (u > 0) {
            var A, h = s(u), d = (-a - h) / (2 * o);
            (A = (-a + h) / (2 * o)) >= 0 && A <= 1 && (r[c++] = A);
            d >= 0 && d <= 1 && (r[c++] = d);
        }
    }
    return c;
};
export const cubicSubdivide = function(t, e, n, i, r, a) {
    var o = (e - t) * r + t, s = (n - e) * r + e, l = (i - n) * r + n, c = (s - o) * r + o, u = (l - s) * r + s, A = (u - c) * r + c;
    a[0] = t;
    a[1] = o;
    a[2] = c;
    a[3] = A;
    a[4] = A;
    a[5] = u;
    a[6] = l;
    a[7] = i;
};
export const cubicProjectPoint = function(t, e, n, i, r, o, l, u, A, p, g) {
    var m, y, w, b, x, B = .005, C = 1 / 0;
    h[0] = A;
    h[1] = p;
    for(var _ = 0; _ < 1; _ += .05)d[0] = v(t, n, r, l, _), d[1] = v(e, i, o, u, _), (b = a(h, d)) < C && (m = _, C = b);
    C = 1 / 0;
    for(var S = 0; S < 32 && !(B < c); S++)y = m - B, w = m + B, d[0] = v(t, n, r, l, y), d[1] = v(e, i, o, u, y), b = a(d, h), y >= 0 && b < C ? (m = y, C = b) : (f[0] = v(t, n, r, l, w), f[1] = v(e, i, o, u, w), x = a(f, h), w <= 1 && x < C ? (m = w, C = x) : B *= .5);
    return g && (g[0] = v(t, n, r, l, m), g[1] = v(e, i, o, u, m)), s(C);
};
export const quadraticAt = m;
export const quadraticDerivativeAt = function(t, e, n, i) {
    return 2 * ((1 - i) * (e - t) + i * (n - e));
};
export const quadraticRootAt = function(t, e, n, i, r) {
    var a = t - 2 * e + n, o = 2 * (e - t), l = t - i, c = 0;
    if (p(a)) {
        if (g(o)) (A = -l / o) >= 0 && A <= 1 && (r[c++] = A);
    } else {
        var u = o * o - 4 * a * l;
        if (p(u)) (A = -o / (2 * a)) >= 0 && A <= 1 && (r[c++] = A);
        else if (u > 0) {
            var A, h = s(u), d = (-o - h) / (2 * a);
            (A = (-o + h) / (2 * a)) >= 0 && A <= 1 && (r[c++] = A);
            d >= 0 && d <= 1 && (r[c++] = d);
        }
    }
    return c;
};
export const quadraticExtremum = function(t, e, n) {
    var i = t + n - 2 * e;
    return 0 === i ? .5 : (t - e) / i;
};
export const quadraticSubdivide = function(t, e, n, i, r) {
    var a = (e - t) * i + t, o = (n - e) * i + e, s = (o - a) * i + a;
    r[0] = t;
    r[1] = a;
    r[2] = s;
    r[3] = s;
    r[4] = o;
    r[5] = n;
};
export const quadraticProjectPoint = function(t, e, n, i, r, o, l, u, A) {
    var p, g = .005, v = 1 / 0;
    h[0] = l;
    h[1] = u;
    for(var y = 0; y < 1; y += .05){
        d[0] = m(t, n, r, y);
        d[1] = m(e, i, o, y);
        (B = a(h, d)) < v && (p = y, v = B);
    }
    v = 1 / 0;
    for(var w = 0; w < 32 && !(g < c); w++){
        var b = p - g, x = p + g;
        d[0] = m(t, n, r, b);
        d[1] = m(e, i, o, b);
        var B = a(d, h);
        if (b >= 0 && B < v) p = b, v = B;
        else {
            f[0] = m(t, n, r, x);
            f[1] = m(e, i, o, x);
            var C = a(f, h);
            x <= 1 && C < v ? (p = x, v = C) : g *= .5;
        }
    }
    return A && (A[0] = m(t, n, r, p), A[1] = m(e, i, o, p)), s(v);
};
