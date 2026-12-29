export const containStroke = function(t, e, n, i, r, a, o) {
    if (0 === r) return !1;
    var s = r, l = 0;
    if (o > e + s && o > i + s || o < e - s && o < i - s || a > t + s && a > n + s || a < t - s && a < n - s) return !1;
    if (t === n) return Math.abs(a - t) <= s / 2;
    var c = (l = (e - i) / (t - n)) * a - o + (t * i - n * e) / (t - n);
    return c * c / (l * l + 1) <= s / 2 * s / 2;
};
