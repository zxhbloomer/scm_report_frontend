export default function(t, e, n, i, r, a) {
    if (a > e && a > i || a < e && a < i) return 0;
    if (i === e) return 0;
    var o = i < e ? 1 : -1, s = (a - e) / (i - e);
    1 !== s && 0 !== s || (o = i < e ? .5 : -.5);
    var l = s * (n - t) + t;
    return l === r ? 1 / 0 : l > r ? o : 0;
};
