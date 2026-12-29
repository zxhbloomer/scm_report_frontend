import * as i from "./echarts-number-util.js";
var r = i.round;
function a(t) {
    return i.getPrecisionSafe(t) + 2;
}
function o(t, e, n) {
    t[e] = Math.max(Math.min(t[e], n[1]), n[0]);
}
function s(t, e) {
    !isFinite(t[0]) && (t[0] = e[0]);
    !isFinite(t[1]) && (t[1] = e[1]);
    o(t, 0, e);
    o(t, 1, e);
    t[0] > t[1] && (t[0] = t[1]);
}
export const intervalScaleNiceTicks = function(t, e, n, o) {
    var l = {}, c = t[1] - t[0], u = l.interval = i.nice(c / e, !0);
    null != n && u < n && (u = l.interval = n);
    null != o && u > o && (u = l.interval = o);
    var A = l.intervalPrecision = a(u);
    return s(l.niceTickExtent = [
        r(Math.ceil(t[0] / u) * u, A),
        r(Math.floor(t[1] / u) * u, A)
    ], t), l;
};
export const getIntervalPrecision = a;
export const fixExtent = s;
