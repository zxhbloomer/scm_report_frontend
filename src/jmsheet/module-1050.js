var i = require("./module-3.js"), r = require("./module-38.js"), a = require("./module-62.js"), o = require("./module-505.js"), s = require("./module-289.js"), l = s.prototype, c = Math.ceil, u = Math.floor, A = 1e3, h = 6e4, d = 36e5, f = 864e5, p = s.extend({
    type: "time",
    getLabel: function(t) {
        var e = this._stepLvl, n = new Date(t);
        return a.formatTime(e[0], n, this.getSetting("useUTC"));
    },
    niceExtent: function(t) {
        var e = this._extent;
        if (e[0] === e[1] && (e[0] -= f, e[1] += f), e[1] === -1 / 0 && e[0] === 1 / 0) {
            var n = new Date;
            e[1] = +new Date(n.getFullYear(), n.getMonth(), n.getDate());
            e[0] = e[1] - f;
        }
        this.niceTicks(t.splitNumber, t.minInterval, t.maxInterval);
        var i = this._interval;
        t.fixMin || (e[0] = r.round(u(e[0] / i) * i));
        t.fixMax || (e[1] = r.round(c(e[1] / i) * i));
    },
    niceTicks: function(t, e, n) {
        t = t || 10;
        var i = this._extent, a = i[1] - i[0], s = a / t;
        null != e && s < e && (s = e);
        null != n && s > n && (s = n);
        var l = g.length, A = function(t, e, n, i) {
            for(; n < i;){
                var r = n + i >>> 1;
                t[r][1] < e ? n = r + 1 : i = r;
            }
            return n;
        }(g, s, 0, l), h = g[Math.min(A, l - 1)], d = h[1];
        if ("year" === h[0]) {
            var f = a / d;
            d *= r.nice(f / t, !0);
        }
        var p = this.getSetting("useUTC") ? 0 : 60 * new Date(+i[0] || +i[1]).getTimezoneOffset() * 1e3, v = [
            Math.round(c((i[0] - p) / d) * d + p),
            Math.round(u((i[1] - p) / d) * d + p)
        ];
        o.fixExtent(v, i);
        this._stepLvl = h;
        this._interval = d;
        this._niceExtent = v;
    },
    parse: function(t) {
        return +r.parseDate(t);
    }
});
i.each([
    "contain",
    "normalize"
], function(t) {
    p.prototype[t] = function(e) {
        return l[t].call(this, this.parse(e));
    };
});
var g = [
    [
        "hh:mm:ss",
        A
    ],
    [
        "hh:mm:ss",
        5e3
    ],
    [
        "hh:mm:ss",
        1e4
    ],
    [
        "hh:mm:ss",
        15e3
    ],
    [
        "hh:mm:ss",
        3e4
    ],
    [
        "hh:mm\nMM-dd",
        h
    ],
    [
        "hh:mm\nMM-dd",
        3e5
    ],
    [
        "hh:mm\nMM-dd",
        6e5
    ],
    [
        "hh:mm\nMM-dd",
        9e5
    ],
    [
        "hh:mm\nMM-dd",
        18e5
    ],
    [
        "hh:mm\nMM-dd",
        d
    ],
    [
        "hh:mm\nMM-dd",
        72e5
    ],
    [
        "hh:mm\nMM-dd",
        216e5
    ],
    [
        "hh:mm\nMM-dd",
        432e5
    ],
    [
        "MM-dd\nyyyy",
        f
    ],
    [
        "MM-dd\nyyyy",
        1728e5
    ],
    [
        "MM-dd\nyyyy",
        2592e5
    ],
    [
        "MM-dd\nyyyy",
        3456e5
    ],
    [
        "MM-dd\nyyyy",
        432e6
    ],
    [
        "MM-dd\nyyyy",
        5184e5
    ],
    [
        "week",
        6048e5
    ],
    [
        "MM-dd\nyyyy",
        864e6
    ],
    [
        "week",
        12096e5
    ],
    [
        "week",
        18144e5
    ],
    [
        "month",
        26784e5
    ],
    [
        "week",
        36288e5
    ],
    [
        "month",
        53568e5
    ],
    [
        "week",
        6048e6
    ],
    [
        "quarter",
        8208e6
    ],
    [
        "month",
        107136e5
    ],
    [
        "month",
        13392e6
    ],
    [
        "half-year",
        16416e6
    ],
    [
        "month",
        214272e5
    ],
    [
        "month",
        26784e6
    ],
    [
        "year",
        32832e6
    ]
];
p.create = function(t) {
    return new p({
        useUTC: t.ecModel.get("useUTC")
    });
};
var v = p;
module.exports = v;
