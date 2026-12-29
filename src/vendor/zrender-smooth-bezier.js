import * as i from "../vendor/zrender-vector2.js";
var r = i.min, a = i.max, o = i.scale, s = i.distance, l = i.add, c = i.clone, u = i.sub;
var exported = function(t, e, n, i) {
    var A, h, d, f, p = [], g = [], v = [], m = [];
    if (i) {
        d = [
            1 / 0,
            1 / 0
        ];
        f = [
            -1 / 0,
            -1 / 0
        ];
        for(var y = 0, w = t.length; y < w; y++)r(d, d, t[y]), a(f, f, t[y]);
        r(d, d, i[0]);
        a(f, f, i[1]);
    }
    for(y = 0, w = t.length; y < w; y++){
        var b = t[y];
        if (n) A = t[y ? y - 1 : w - 1], h = t[(y + 1) % w];
        else {
            if (0 === y || y === w - 1) {
                p.push(c(t[y]));
                continue;
            }
            A = t[y - 1];
            h = t[y + 1];
        }
        u(g, h, A);
        o(g, g, e);
        var x = s(b, A), B = s(b, h), C = x + B;
        0 !== C && (x /= C, B /= C);
        o(v, g, -x);
        o(m, g, B);
        var _ = l([], b, v), S = l([], b, m);
        i && (a(_, _, d), r(_, _, f), a(S, S, d), r(S, S, f));
        p.push(_);
        p.push(S);
    }
    return n && p.push(p.shift()), p;
};

export default exported;
