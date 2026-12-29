var n = "undefined" == typeof Float32Array ? Array : Float32Array;
function i(t) {
    return Math.sqrt(a(t));
}
var r = i;
function a(t) {
    return t[0] * t[0] + t[1] * t[1];
}
var o = a;
function s(t, e) {
    return Math.sqrt((t[0] - e[0]) * (t[0] - e[0]) + (t[1] - e[1]) * (t[1] - e[1]));
}
var l = s;
function c(t, e) {
    return (t[0] - e[0]) * (t[0] - e[0]) + (t[1] - e[1]) * (t[1] - e[1]);
}
var u = c;
export const create = function(t, e) {
    var i = new n(2);
    return null == t && (t = 0), null == e && (e = 0), i[0] = t, i[1] = e, i;
};
export const copy = function(t, e) {
    return t[0] = e[0], t[1] = e[1], t;
};
export const clone = function(t) {
    var e = new n(2);
    return e[0] = t[0], e[1] = t[1], e;
};
export const set = function(t, e, n) {
    return t[0] = e, t[1] = n, t;
};
export const add = function(t, e, n) {
    return t[0] = e[0] + n[0], t[1] = e[1] + n[1], t;
};
export const scaleAndAdd = function(t, e, n, i) {
    return t[0] = e[0] + n[0] * i, t[1] = e[1] + n[1] * i, t;
};
export const sub = function(t, e, n) {
    return t[0] = e[0] - n[0], t[1] = e[1] - n[1], t;
};
export const len = i;
export const length = r;
export const lenSquare = a;
export const lengthSquare = o;
export const mul = function(t, e, n) {
    return t[0] = e[0] * n[0], t[1] = e[1] * n[1], t;
};
export const div = function(t, e, n) {
    return t[0] = e[0] / n[0], t[1] = e[1] / n[1], t;
};
export const dot = function(t, e) {
    return t[0] * e[0] + t[1] * e[1];
};
export const scale = function(t, e, n) {
    return t[0] = e[0] * n, t[1] = e[1] * n, t;
};
export const normalize = function(t, e) {
    var n = i(e);
    return 0 === n ? (t[0] = 0, t[1] = 0) : (t[0] = e[0] / n, t[1] = e[1] / n), t;
};
export const distance = s;
export const dist = l;
export const distanceSquare = c;
export const distSquare = u;
export const negate = function(t, e) {
    return t[0] = -e[0], t[1] = -e[1], t;
};
export const lerp = function(t, e, n, i) {
    return t[0] = e[0] + i * (n[0] - e[0]), t[1] = e[1] + i * (n[1] - e[1]), t;
};
export const applyTransform = function(t, e, n) {
    var i = e[0], r = e[1];
    return t[0] = n[0] * i + n[2] * r + n[4], t[1] = n[1] * i + n[3] * r + n[5], t;
};
export const min = function(t, e, n) {
    return t[0] = Math.min(e[0], n[0]), t[1] = Math.min(e[1], n[1]), t;
};
export const max = function(t, e, n) {
    return t[0] = Math.max(e[0], n[0]), t[1] = Math.max(e[1], n[1]), t;
};
