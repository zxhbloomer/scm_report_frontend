import i from "./echarts-animation.js";
import * as r from "./zrender-color-util.js";
import { isArrayLike as a } from "./zrender-util.js";
var o = Array.prototype.slice;
function s(t, e) {
    return t[e];
}
function l(t, e, n) {
    t[e] = n;
}
function c(t, e, n) {
    return (e - t) * n + t;
}
function u(t, e, n) {
    return n > .5 ? e : t;
}
function A(t, e, n, i, r) {
    var a = t.length;
    if (1 === r) for(var o = 0; o < a; o++)i[o] = c(t[o], e[o], n);
    else {
        var s = a && t[0].length;
        for(o = 0; o < a; o++)for(var l = 0; l < s; l++)i[o][l] = c(t[o][l], e[o][l], n);
    }
}
function h(t, e, n) {
    var i = t.length, r = e.length;
    if (i !== r) if (i > r) t.length = r;
    else for(var a = i; a < r; a++)t.push(1 === n ? e[a] : o.call(e[a]));
    var s = t[0] && t[0].length;
    for(a = 0; a < t.length; a++)if (1 === n) isNaN(t[a]) && (t[a] = e[a]);
    else for(var l = 0; l < s; l++)isNaN(t[a][l]) && (t[a][l] = e[a][l]);
}
function d(t, e, n) {
    if (t === e) return !0;
    var i = t.length;
    if (i !== e.length) return !1;
    if (1 === n) {
        for(var r = 0; r < i; r++)if (t[r] !== e[r]) return !1;
    } else {
        var a = t[0].length;
        for(r = 0; r < i; r++)for(var o = 0; o < a; o++)if (t[r][o] !== e[r][o]) return !1;
    }
    return !0;
}
function f(t, e, n, i, r, a, o, s, l) {
    var c = t.length;
    if (1 === l) for(var u = 0; u < c; u++)s[u] = p(t[u], e[u], n[u], i[u], r, a, o);
    else {
        var A = t[0].length;
        for(u = 0; u < c; u++)for(var h = 0; h < A; h++)s[u][h] = p(t[u][h], e[u][h], n[u][h], i[u][h], r, a, o);
    }
}
function p(t, e, n, i, r, a, o) {
    var s = .5 * (n - t), l = .5 * (i - e);
    return (2 * (e - n) + s + l) * o + (-3 * (e - n) - 2 * s - l) * a + s * r + e;
}
function g(t) {
    if (a(t)) {
        var e = t.length;
        if (a(t[0])) {
            for(var n = [], i = 0; i < e; i++)n.push(o.call(t[i]));
            return n;
        }
        return o.call(t);
    }
    return t;
}
function v(t) {
    return t[0] = Math.floor(t[0]), t[1] = Math.floor(t[1]), t[2] = Math.floor(t[2]), "rgba(" + t.join(",") + ")";
}
function m(t, e, n, o, s, l) {
    var g = t._getter, m = t._setter, y = "spline" === e, w = o.length;
    if (w) {
        var b, x = o[0].value, B = a(x), C = !1, _ = !1, S = B ? function(t) {
            var e = t[t.length - 1].value;
            return a(e && e[0]) ? 2 : 1;
        }(o) : 0;
        o.sort(function(t, e) {
            return t.time - e.time;
        });
        b = o[w - 1].time;
        for(var k = [], I = [], L = o[0].value, M = !0, T = 0; T < w; T++){
            k.push(o[T].time / b);
            var D = o[T].value;
            if (B && d(D, L, S) || !B && D === L || (M = !1), L = D, "string" == typeof D) {
                var F = r.parse(D);
                F ? (D = F, C = !0) : _ = !0;
            }
            I.push(D);
        }
        if (l || !M) {
            var E = I[w - 1];
            for(T = 0; T < w - 1; T++)B ? h(I[T], E, S) : !isNaN(I[T]) || isNaN(E) || _ || C || (I[T] = E);
            B && h(g(t._target, s), E, S);
            var O, P, N, U, Q, R = 0, H = 0;
            if (C) var j = [
                0,
                0,
                0,
                0
            ];
            var z = new i({
                target: t._target,
                life: b,
                loop: t._loop,
                delay: t._delay,
                onframe: function(t, e) {
                    var n;
                    if (e < 0) n = 0;
                    else if (e < H) {
                        for(n = Math.min(R + 1, w - 1); n >= 0 && !(k[n] <= e); n--);
                        n = Math.min(n, w - 2);
                    } else {
                        for(n = R; n < w && !(k[n] > e); n++);
                        n = Math.min(n - 1, w - 2);
                    }
                    R = n;
                    H = e;
                    var i = k[n + 1] - k[n];
                    if (0 !== i) if (O = (e - k[n]) / i, y) if (N = I[n], P = I[0 === n ? n : n - 1], U = I[n > w - 2 ? w - 1 : n + 1], Q = I[n > w - 3 ? w - 1 : n + 2], B) f(P, N, U, Q, O, O * O, O * O * O, g(t, s), S);
                    else {
                        if (C) r = f(P, N, U, Q, O, O * O, O * O * O, j, 1), r = v(j);
                        else {
                            if (_) return u(N, U, O);
                            r = p(P, N, U, Q, O, O * O, O * O * O);
                        }
                        m(t, s, r);
                    }
                    else if (B) A(I[n], I[n + 1], O, g(t, s), S);
                    else {
                        var r;
                        if (C) A(I[n], I[n + 1], O, j, 1), r = v(j);
                        else {
                            if (_) return u(I[n], I[n + 1], O);
                            r = c(I[n], I[n + 1], O);
                        }
                        m(t, s, r);
                    }
                },
                ondestroy: n
            });
            return e && "spline" !== e && (z.easing = e), z;
        }
    }
}
var y = function(t, e, n, i) {
    this._tracks = {};
    this._target = t;
    this._loop = e || !1;
    this._getter = n || s;
    this._setter = i || l;
    this._clipCount = 0;
    this._delay = 0;
    this._doneList = [];
    this._onframeList = [];
    this._clipList = [];
};
y.prototype = {
    when: function(t, e) {
        var n = this._tracks;
        for(var i in e)if (e.hasOwnProperty(i)) {
            if (!n[i]) {
                n[i] = [];
                var r = this._getter(this._target, i);
                if (null == r) continue;
                0 !== t && n[i].push({
                    time: 0,
                    value: g(r)
                });
            }
            n[i].push({
                time: t,
                value: e[i]
            });
        }
        return this;
    },
    during: function(t) {
        return this._onframeList.push(t), this;
    },
    pause: function() {
        for(var t = 0; t < this._clipList.length; t++)this._clipList[t].pause();
        this._paused = !0;
    },
    resume: function() {
        for(var t = 0; t < this._clipList.length; t++)this._clipList[t].resume();
        this._paused = !1;
    },
    isPaused: function() {
        return !!this._paused;
    },
    _doneCallback: function() {
        this._tracks = {};
        this._clipList.length = 0;
        for(var t = this._doneList, e = t.length, n = 0; n < e; n++)t[n].call(this);
    },
    start: function(t, e) {
        var n, i = this, r = 0, a = function() {
            --r || i._doneCallback();
        };
        for(var o in this._tracks)if (this._tracks.hasOwnProperty(o)) {
            var s = m(this, t, a, this._tracks[o], o, e);
            s && (this._clipList.push(s), r++, this.animation && this.animation.addClip(s), n = s);
        }
        if (n) {
            var l = n.onframe;
            n.onframe = function(t, e) {
                l(t, e);
                for(var n = 0; n < i._onframeList.length; n++)i._onframeList[n](t, e);
            };
        }
        return r || this._doneCallback(), this;
    },
    stop: function(t) {
        for(var e = this._clipList, n = this.animation, i = 0; i < e.length; i++){
            var r = e[i];
            t && r.onframe(this._target, 1);
            n && n.removeClip(r);
        }
        e.length = 0;
    },
    delay: function(t) {
        return this._delay = t, this;
    },
    done: function(t) {
        return t && this._doneList.push(t), this;
    },
    getClips: function() {
        return this._clipList;
    }
};
var w = y;
export default w;
