var n = Math.log(2);
function i(t, e, r, a, o, s) {
    var l = a + "-" + o, c = t.length;
    if (s.hasOwnProperty(l)) return s[l];
    if (1 === e) {
        var u = Math.round(Math.log((1 << c) - 1 & ~o) / n);
        return t[r][u];
    }
    for(var A = a | 1 << r, h = r + 1; a & 1 << h;)h++;
    for(var d = 0, f = 0, p = 0; f < c; f++){
        var g = 1 << f;
        g & o || (d += (p % 2 ? -1 : 1) * t[r][f] * i(t, e - 1, h, A, o | g, s), p++);
    }
    return s[l] = d, d;
}
export const buildTransformer = function(t, e) {
    var n = [
        [
            t[0],
            t[1],
            1,
            0,
            0,
            0,
            -e[0] * t[0],
            -e[0] * t[1]
        ],
        [
            0,
            0,
            0,
            t[0],
            t[1],
            1,
            -e[1] * t[0],
            -e[1] * t[1]
        ],
        [
            t[2],
            t[3],
            1,
            0,
            0,
            0,
            -e[2] * t[2],
            -e[2] * t[3]
        ],
        [
            0,
            0,
            0,
            t[2],
            t[3],
            1,
            -e[3] * t[2],
            -e[3] * t[3]
        ],
        [
            t[4],
            t[5],
            1,
            0,
            0,
            0,
            -e[4] * t[4],
            -e[4] * t[5]
        ],
        [
            0,
            0,
            0,
            t[4],
            t[5],
            1,
            -e[5] * t[4],
            -e[5] * t[5]
        ],
        [
            t[6],
            t[7],
            1,
            0,
            0,
            0,
            -e[6] * t[6],
            -e[6] * t[7]
        ],
        [
            0,
            0,
            0,
            t[6],
            t[7],
            1,
            -e[7] * t[6],
            -e[7] * t[7]
        ]
    ], r = {}, a = i(n, 8, 0, 0, 0, r);
    if (0 !== a) {
        for(var o = [], s = 0; s < 8; s++)for(var l = 0; l < 8; l++)null == o[l] && (o[l] = 0), o[l] += ((s + l) % 2 ? -1 : 1) * i(n, 7, 0 === s ? 1 : 0, 1 << s, 1 << l, r) / a * e[s];
        return function(t, e, n) {
            var i = e * o[6] + n * o[7] + 1;
            t[0] = (e * o[0] + n * o[1] + o[2]) / i;
            t[1] = (e * o[3] + n * o[4] + o[5]) / i;
        };
    }
};
