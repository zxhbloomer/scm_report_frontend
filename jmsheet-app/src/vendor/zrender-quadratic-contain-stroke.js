import * as dep148 from "./zrender-bezier-curve-math.js";
var i = dep148.quadraticProjectPoint;
export const containStroke = function(t, e, n, r, a, o, s, l, c) {
    if (0 === s) return !1;
    var u = s;
    return !(c > e + u && c > r + u && c > o + u || c < e - u && c < r - u && c < o - u || l > t + u && l > n + u && l > a + u || l < t - u && l < n - u && l < a - u) && i(t, e, n, r, a, o, l, c, null) <= u / 2;
};
