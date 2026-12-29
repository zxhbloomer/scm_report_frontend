var n = 32, i = 7;
function r(t, e, n, i) {
    var r = e + 1;
    if (r === n) return 1;
    if (i(t[r++], t[e]) < 0) {
        for(; r < n && i(t[r], t[r - 1]) < 0;)r++;
        !function(t, e, n) {
            n--;
            for(; e < n;){
                var i = t[e];
                t[e++] = t[n];
                t[n--] = i;
            }
        }(t, e, r);
    } else for(; r < n && i(t[r], t[r - 1]) >= 0;)r++;
    return r - e;
}
function a(t, e, n, i, r) {
    for(i === e && i++; i < n; i++){
        for(var a, o = t[i], s = e, l = i; s < l;)r(o, t[a = s + l >>> 1]) < 0 ? l = a : s = a + 1;
        var c = i - s;
        switch(c){
            case 3:
                t[s + 3] = t[s + 2];
            case 2:
                t[s + 2] = t[s + 1];
            case 1:
                t[s + 1] = t[s];
                break;
            default:
                for(; c > 0;)t[s + c] = t[s + c - 1], c--;
        }
        t[s] = o;
    }
}
function o(t, e, n, i, r, a) {
    var o = 0, s = 0, l = 1;
    if (a(t, e[n + r]) > 0) {
        for(s = i - r; l < s && a(t, e[n + r + l]) > 0;)o = l, (l = 1 + (l << 1)) <= 0 && (l = s);
        l > s && (l = s);
        o += r;
        l += r;
    } else {
        for(s = r + 1; l < s && a(t, e[n + r - l]) <= 0;)o = l, (l = 1 + (l << 1)) <= 0 && (l = s);
        l > s && (l = s);
        var c = o;
        o = r - l;
        l = r - c;
    }
    for(o++; o < l;){
        var u = o + (l - o >>> 1);
        a(t, e[n + u]) > 0 ? o = u + 1 : l = u;
    }
    return l;
}
function s(t, e, n, i, r, a) {
    var o = 0, s = 0, l = 1;
    if (a(t, e[n + r]) < 0) {
        for(s = r + 1; l < s && a(t, e[n + r - l]) < 0;)o = l, (l = 1 + (l << 1)) <= 0 && (l = s);
        l > s && (l = s);
        var c = o;
        o = r - l;
        l = r - c;
    } else {
        for(s = i - r; l < s && a(t, e[n + r + l]) >= 0;)o = l, (l = 1 + (l << 1)) <= 0 && (l = s);
        l > s && (l = s);
        o += r;
        l += r;
    }
    for(o++; o < l;){
        var u = o + (l - o >>> 1);
        a(t, e[n + u]) < 0 ? l = u : o = u + 1;
    }
    return l;
}
function l(t, e) {
    var n, r, a, l = i, c = 0;
    n = t.length;
    var u = [];
    function A(n) {
        var A = r[n], h = a[n], d = r[n + 1], f = a[n + 1];
        a[n] = h + f;
        n === c - 3 && (r[n + 1] = r[n + 2], a[n + 1] = a[n + 2]);
        c--;
        var p = s(t[d], t, A, h, 0, e);
        A += p;
        0 !== (h -= p) && 0 !== (f = o(t[A + h - 1], t, d, f, f - 1, e)) && (h <= f ? function(n, r, a, c) {
            var A = 0;
            for(A = 0; A < r; A++)u[A] = t[n + A];
            var h = 0, d = a, f = n;
            if (t[f++] = t[d++], 0 == --c) {
                for(A = 0; A < r; A++)t[f + A] = u[h + A];
                return;
            }
            if (1 === r) {
                for(A = 0; A < c; A++)t[f + A] = t[d + A];
                return void (t[f + c] = u[h]);
            }
            var p, g, v, m = l;
            for(;;){
                p = 0;
                g = 0;
                v = !1;
                do {
                    if (e(t[d], u[h]) < 0) {
                        if (t[f++] = t[d++], g++, p = 0, 0 == --c) {
                            v = !0;
                            break;
                        }
                    } else if (t[f++] = u[h++], p++, g = 0, 1 == --r) {
                        v = !0;
                        break;
                    }
                }while ((p | g) < m)
                if (v) break;
                do {
                    if (0 !== (p = s(t[d], u, h, r, 0, e))) {
                        for(A = 0; A < p; A++)t[f + A] = u[h + A];
                        if (f += p, h += p, (r -= p) <= 1) {
                            v = !0;
                            break;
                        }
                    }
                    if (t[f++] = t[d++], 0 == --c) {
                        v = !0;
                        break;
                    }
                    if (0 !== (g = o(u[h], t, d, c, 0, e))) {
                        for(A = 0; A < g; A++)t[f + A] = t[d + A];
                        if (f += g, d += g, 0 === (c -= g)) {
                            v = !0;
                            break;
                        }
                    }
                    if (t[f++] = u[h++], 1 == --r) {
                        v = !0;
                        break;
                    }
                    m--;
                }while (p >= i || g >= i)
                if (v) break;
                m < 0 && (m = 0);
                m += 2;
            }
            if ((l = m) < 1 && (l = 1), 1 === r) {
                for(A = 0; A < c; A++)t[f + A] = t[d + A];
                t[f + c] = u[h];
            } else {
                if (0 === r) throw new Error;
                for(A = 0; A < r; A++)t[f + A] = u[h + A];
            }
        }(A, h, d, f) : function(n, r, a, c) {
            var A = 0;
            for(A = 0; A < c; A++)u[A] = t[a + A];
            var h = n + r - 1, d = c - 1, f = a + c - 1, p = 0, g = 0;
            if (t[f--] = t[h--], 0 == --r) {
                for(p = f - (c - 1), A = 0; A < c; A++)t[p + A] = u[A];
                return;
            }
            if (1 === c) {
                for(g = (f -= r) + 1, p = (h -= r) + 1, A = r - 1; A >= 0; A--)t[g + A] = t[p + A];
                return void (t[f] = u[d]);
            }
            var v = l;
            for(;;){
                var m = 0, y = 0, w = !1;
                do {
                    if (e(u[d], t[h]) < 0) {
                        if (t[f--] = t[h--], m++, y = 0, 0 == --r) {
                            w = !0;
                            break;
                        }
                    } else if (t[f--] = u[d--], y++, m = 0, 1 == --c) {
                        w = !0;
                        break;
                    }
                }while ((m | y) < v)
                if (w) break;
                do {
                    if (0 !== (m = r - s(u[d], t, n, r, r - 1, e))) {
                        for(r -= m, g = (f -= m) + 1, p = (h -= m) + 1, A = m - 1; A >= 0; A--)t[g + A] = t[p + A];
                        if (0 === r) {
                            w = !0;
                            break;
                        }
                    }
                    if (t[f--] = u[d--], 1 == --c) {
                        w = !0;
                        break;
                    }
                    if (0 !== (y = c - o(t[h], u, 0, c, c - 1, e))) {
                        for(c -= y, g = (f -= y) + 1, p = (d -= y) + 1, A = 0; A < y; A++)t[g + A] = u[p + A];
                        if (c <= 1) {
                            w = !0;
                            break;
                        }
                    }
                    if (t[f--] = t[h--], 0 == --r) {
                        w = !0;
                        break;
                    }
                    v--;
                }while (m >= i || y >= i)
                if (w) break;
                v < 0 && (v = 0);
                v += 2;
            }
            (l = v) < 1 && (l = 1);
            if (1 === c) {
                for(g = (f -= r) + 1, p = (h -= r) + 1, A = r - 1; A >= 0; A--)t[g + A] = t[p + A];
                t[f] = u[d];
            } else {
                if (0 === c) throw new Error;
                for(p = f - (c - 1), A = 0; A < c; A++)t[p + A] = u[A];
            }
        }(A, h, d, f));
    }
    r = [];
    a = [];
    this.mergeRuns = function() {
        for(; c > 1;){
            var t = c - 2;
            if (t >= 1 && a[t - 1] <= a[t] + a[t + 1] || t >= 2 && a[t - 2] <= a[t] + a[t - 1]) a[t - 1] < a[t + 1] && t--;
            else if (a[t] > a[t + 1]) break;
            A(t);
        }
    };
    this.forceMergeRuns = function() {
        for(; c > 1;){
            var t = c - 2;
            t > 0 && a[t - 1] < a[t + 1] && t--;
            A(t);
        }
    };
    this.pushRun = function(t, e) {
        r[c] = t;
        a[c] = e;
        c += 1;
    };
}
var exported = function(t, e, i, o) {
    i || (i = 0);
    o || (o = t.length);
    var s = o - i;
    if (!(s < 2)) {
        var c = 0;
        if (s < n) a(t, i, o, i + (c = r(t, i, o, e)), e);
        else {
            var u = new l(t, e), A = function(t) {
                for(var e = 0; t >= n;)e |= 1 & t, t >>= 1;
                return t + e;
            }(s);
            do {
                if ((c = r(t, i, o, e)) < A) {
                    var h = s;
                    h > A && (h = A);
                    a(t, i, i + h, i + c, e);
                    c = h;
                }
                u.pushRun(i, c);
                u.mergeRuns();
                s -= c;
                i += c;
            }while (0 !== s)
            u.forceMergeRuns();
        }
    }
};

export default exported;
