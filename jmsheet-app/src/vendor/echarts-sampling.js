var n = {
    average: function(t) {
        for(var e = 0, n = 0, i = 0; i < t.length; i++)isNaN(t[i]) || (e += t[i], n++);
        return 0 === n ? NaN : e / n;
    },
    sum: function(t) {
        for(var e = 0, n = 0; n < t.length; n++)e += t[n] || 0;
        return e;
    },
    max: function(t) {
        for(var e = -1 / 0, n = 0; n < t.length; n++)t[n] > e && (e = t[n]);
        return isFinite(e) ? e : NaN;
    },
    min: function(t) {
        for(var e = 1 / 0, n = 0; n < t.length; n++)t[n] < e && (e = t[n]);
        return isFinite(e) ? e : NaN;
    },
    nearest: function(t) {
        return t[0];
    }
}, i = function(t, e) {
    return Math.round(t.length / 2);
};
export default  function(t) {
    return {
        seriesType: t,
        modifyOutputEnd: !0,
        reset: function(t, e, r) {
            var a = t.getData(), o = t.get("sampling"), s = t.coordinateSystem;
            if ("cartesian2d" === s.type && o) {
                var l, c = s.getBaseAxis(), u = s.getOtherAxis(c), A = c.getExtent(), h = Math.abs(A[1] - A[0]), d = Math.round(a.count() / h);
                if (d > 1) "string" == typeof o ? l = n[o] : "function" == typeof o && (l = o), l && t.setData(a.downSample(a.mapDimension(u.dim), 1 / d, l, i));
            }
        }
    };
};
