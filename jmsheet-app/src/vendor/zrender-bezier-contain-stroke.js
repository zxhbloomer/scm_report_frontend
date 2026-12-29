import * as i from "./zrender-bezier-curve-math.js";
export const containStroke = function(t, e, n, r, a, o, s, l, c, u, A) {
    if (0 === c) return !1;
    var h = c;
    return !(A > e + h && A > r + h && A > o + h && A > l + h || A < e - h && A < r - h && A < o - h && A < l - h || u > t + h && u > n + h && u > a + h && u > s + h || u < t - h && u < n - h && u < a - h && u < s - h) && i.cubicProjectPoint(t, e, n, r, a, o, s, l, u, A, null) <= h / 2;
};
