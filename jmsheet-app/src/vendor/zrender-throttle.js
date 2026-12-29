var n = "\0__throttleOriginMethod", i = "\0__throttleRate", r = "\0__throttleType";
function a(t, e, n) {
    var i, r, a, o, s, l = 0, c = 0, u = null;
    function A() {
        c = (new Date).getTime();
        u = null;
        t.apply(a, o || []);
    }
    e = e || 0;
    var h = function() {
        i = (new Date).getTime();
        a = this;
        o = arguments;
        var t = s || e, h = s || n;
        s = null;
        r = i - (h ? l : c) - t;
        clearTimeout(u);
        h ? u = setTimeout(A, t) : r >= 0 ? A() : u = setTimeout(A, -r);
        l = i;
    };
    return h.clear = function() {
        u && (clearTimeout(u), u = null);
    }, h.debounceNextCall = function(t) {
        s = t;
    }, h;
}
export { a as throttle };
export const createOrUpdate = function(t, e, o, s) {
    var l = t[e];
    if (l) {
        var c = l[n] || l, u = l[r];
        if (l[i] !== o || u !== s) {
            if (null == o || !s) return t[e] = c;
            (l = t[e] = a(c, o, "debounce" === s))[n] = c;
            l[r] = s;
            l[i] = o;
        }
        return l;
    }
};
export const clear = function(t, e) {
    var i = t[e];
    i && i[n] && (t[e] = i[n]);
};
